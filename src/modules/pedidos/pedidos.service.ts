import { BadRequestException, Injectable, Inject, forwardRef  } from '@nestjs/common';
import { Pedido } from './pedidos.entity';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { Produto } from '../produto/produto.entity';
import { CarrinhoService } from '../carrinho/carrinho.service';
import { ItensPedidos } from './item-pedidos.entity';

@Injectable()
export class PedidosService {
  constructor(
    @InjectRepository(Pedido)
    private pedidosRepository: Repository<Pedido>,

    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,

    @InjectRepository(ItensPedidos)
    private itemPedidoRepository: Repository<ItensPedidos>,

    @Inject(forwardRef(() => CarrinhoService)) 
    private carrinhosService: CarrinhoService,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async congelamento(){
    const congelamento = new Date (Date.now() - 30 * 60 * 1000);
    const pedidosExpirados = await this.pedidosRepository.find({
      where: {
        status: 'AGUARDANDO_PAGAMENTO',
        dataAtualizacao: LessThan(congelamento)
      },
      relations: ['itens', 'itens.produto']
  });
  for (const pedido of pedidosExpirados) {
    await this.cancelarPedidoExpirado(pedido);
  }
  }

  private async cancelarPedidoExpirado(pedido: Pedido): Promise<void> {
    for (const item of pedido.itens) {
    await this.produtoRepository.decrement(
      { id: item.produto.id },
      'estoqueReservado',
      item.quantidade
    );
  }

  pedido.status = 'CANCELADO';
  await this.pedidosRepository.save(pedido);
  }

  async checkout(clienteId: number, id: number): Promise<Pedido> {
  const pedido = await this.pedidosRepository.findOne({
    where: { id, clienteId, status: 'CRIADO' },
    relations: ['itens', 'itens.produto']
  });

  if (!pedido) {
    throw new BadRequestException('Pedido não encontrado');
  }

  for (const item of pedido.itens) {
    if (item.produto.estoque < item.quantidade) {
      throw new BadRequestException(
        `Estoque insuficiente para ${item.produto.nome}`
      );
    }
  }

  for (const item of pedido.itens) {
    await this.produtoRepository.increment(
      { id: item.produto.id },
      'estoqueReservado',
      item.quantidade
    );
  }

  pedido.status = 'AGUARDANDO_PAGAMENTO';
  pedido.dataAtualizacao = new Date();
  
  return await this.pedidosRepository.save(pedido);
}

  async findAll(): Promise<any[]> {
    const pedidos = await this.pedidosRepository.find({
      relations: ['itens', 'itens.produto', 'cliente'],
    });

    return pedidos.map((pedido) => ({
      ...pedido,
      total: pedido.itens.reduce((total, item) => {
        return total + item.quantidade * item.produto.preco;
      }, 0),
    }));
  }

  async buscarClienteId(clienteId: number): Promise<any[]>{
    const pedidos = await this.pedidosRepository.find({
      where: { clienteId },
      relations: ['itens', 'itens.produto', 'cliente'],
    });

     return pedidos.map((pedido) => ({
      ...pedido,
      total: pedido.itens.reduce((total, item) => {
        return total + item.quantidade * item.produto.preco;
      }, 0),
    }));
  } 

  async findOne(id: number): Promise<Pedido | null> {
    return this.pedidosRepository.findOne({
      where: { id},
      relations: ['itens', 'itens.produto'],
    });
  }

  async create(clienteId: number): Promise<Pedido> {
    const pedidoAguardando  = await this.pedidosRepository.findOne({
      where: {
        clienteId,
        status: 'AGUARDANDO_PAGAMENTO' 
      }
    });

    if (pedidoAguardando) {
      throw new BadRequestException(
      'Você já tem um pedido aguardando pagamento. Finalize-o antes de criar um novo.'
      );
    }

    const pedidoAberto = await this.pedidosRepository.findOne({
    where: { 
      clienteId, 
      status: 'CRIADO' 
    }
  });

  if (pedidoAberto){
    throw new BadRequestException(
      'vc já tem um pedido aberto. finalize a compra'
    )
  }
    const novoPedido = this.pedidosRepository.create({
      clienteId,
      status: 'CRIADO',
    });
    return this.pedidosRepository.save(novoPedido);
  }

  async update(id: number, status: string): Promise<Pedido | null> {
    const pedido = await this.pedidosRepository.findOne({
      where: {id}
    })
    if(!pedido){
      throw new BadRequestException('pedido não encontrado')
    }
    if (pedido.status === 'PAGO' || pedido.status === 'CANCELADO') {
    throw new BadRequestException('Pedido finalizado não pode ser alterado');
    }
    await this.pedidosRepository.update(id, { status });
    return this.findOne(id);
  }

  async criarPedidoCarrinho(clienteId: number): Promise<Pedido | null>{
    const carrinho = await this.carrinhosService.obterCarrinhoDoCliente(clienteId);

    if (!carrinho.itens || carrinho.itens.length == 0){
      throw new BadRequestException('Carinho vazio')
    }

    for( const item of carrinho.itens){
      const produto = await this.produtoRepository.findOne({
        where: {id: item.produtoId}
      })

      if(!produto || produto.status !== 'ativo'){
        throw new BadRequestException(`produto indisponivel ${item.produto.nome}`)
      }
    }

    const pedido = this.pedidosRepository.create({
      clienteId, 
      status: 'CRIADO'
    })

    const salvando = await this.pedidosRepository.save(pedido)

    for (const itemCarrinho of carrinho.itens) {
      const itemPedido = this.itemPedidoRepository.create({
        pedidoId: salvando.id,
        produtoId: itemCarrinho.produtoId,
        quantidade: itemCarrinho.quantidade,
        precoUnitario: itemCarrinho.precoUnitario
      });
      await this.itemPedidoRepository.save(itemPedido);
    }

    await this.carrinhosService.limparCarrinho(clienteId);

    return this.findOne(salvando.id);
  }

  async deleteCliente(clienteId: number, id: number): Promise<Pedido> {
    const pedido = await this.pedidosRepository.findOne({
      where: {id, clienteId }
    })
    if(!pedido || pedido.status == 'PAGO' || pedido.status == 'CANCELADO'){
      throw new BadRequestException();
    }
    pedido.status = 'CANCELADO';
    return await this.pedidosRepository.save(pedido);
  }

  async deleteAdmin(id:number): Promise<void>{
    const pedido = await this.pedidosRepository.findOne({
      where: {id},
    })

    if(!pedido){
      throw new BadRequestException('pedido não existe')
    }

    await this.pedidosRepository.delete(id)
  }

  //estou utilizando outro método no service de pagamento
  async confirmarPagamento(pedidoId: number): Promise<Pedido> {
    const pedido = await this.pedidosRepository.findOneOrFail({
      where: { id: pedidoId },
      relations: ['itens', 'itens.produto'],
    });

    //verificar se o pedido está aguardando o pagamento
    if (pedido.status !== 'AGUARDANDO_PAGAMENTO') {
      throw new BadRequestException('Pedido não está aguardando pagamento');
    }
    //vou retirar do estoque
    for (const item of pedido.itens) {
      await this.produtoRepository.decrement(
        { id: item.produto.id },
        'estoque',
        item.quantidade,
      );
    }
    //salvando com status atualizado
    pedido.status = 'PAGO';
    return this.pedidosRepository.save(pedido);
  }
}