import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Pagamento } from './pagamentos.entity';
import { Repository } from 'typeorm';
import { Pedido } from '../pedidos/pedidos.entity';
import { Produto } from '../produto/produto.entity';

@Injectable()
export class PagamentosService {
  constructor(
    @InjectRepository(Pagamento)
    private pagamentoRepository: Repository<Pagamento>,

    @InjectRepository(Pedido)
    private pedidoRepository: Repository<Pedido>,

    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
  ) {}

  async findAll(): Promise<Pagamento[]> {
    return this.pagamentoRepository.find();
  }

  async findOne(id: number): Promise<Pagamento | null> {
    return this.pagamentoRepository.findOneBy({ id });
  }

  async create(
    pedidoId: number,
    pagamento: Partial<Pagamento>,
  ): Promise<Pagamento | null> {
    const pedido = await this.pedidoRepository.findOneOrFail({
      where: { id: pedidoId },
      relations: ['itens', 'itens.produto'],
    });

    if(!pedido){
      throw new BadRequestException('Pedido não existe')
    }
    if (pedido.status !== 'AGUARDANDO_PAGAMENTO') {
      return null;
    }
    const pagamentoExistente = await this.pagamentoRepository.findOne({
    where: { pedidoId },
    });
    if (pagamentoExistente) {
    throw new BadRequestException('Pedido já possui um pagamento criado');
    }
    const valorTotal = pedido.itens.reduce((total, item) => {
      return total + item.quantidade * item.produto.preco;
    }, 0);


    const novoPagamento = this.pagamentoRepository.create({
      ...pagamento,
      pedidoId: pedidoId,
      status: 'Pendente',
      valor: valorTotal,
    });

    return this.pagamentoRepository.save(novoPagamento);
  }

  async update(
    id: number,
    pagamento: Partial<Pagamento>,
  ): Promise<Pagamento | null> {
    const pagamentoExistente = await this.pagamentoRepository.findOneBy({ id });

    if (pagamento.metodo && pagamento.metodo !== pagamentoExistente?.metodo) {
      throw new BadRequestException('Não é possivel a alteração do método');
    }

    await this.pagamentoRepository.update(id, pagamento);
    return this.pagamentoRepository.findOneBy({ id });
  }

  async delete(id: number): Promise<void> {
    await this.pagamentoRepository.delete(id);
  }

  async cancelar(pagamentoId: number): Promise<Pagamento | null> {
    const pagamento = await this.pagamentoRepository.findOneOrFail({
      where: { id: pagamentoId },
      relations: ['pedido', 'pedido.itens', 'pedido.itens.produto'],
    });

    if (pagamento.status !== 'Pendente') {
      return null;
    }

    for (const item of pagamento.pedido.itens) {
    await this.produtoRepository.decrement(
      { id: item.produto.id },
      'estoqueReservado',
      item.quantidade
    );
    }
    pagamento.pedido.status = 'CANCELADO';
    await this.pedidoRepository.save(pagamento.pedido);

    return pagamento;
  }

  async pago(pagamentoId: number): Promise<Pagamento | null> {
    const pago = await this.pagamentoRepository.findOneOrFail({
      where: { id: pagamentoId },
      relations: ['pedido', 'pedido.itens', 'pedido.itens.produto'],
    });

    if (pago.pedido.status !== 'AGUARDANDO_PAGAMENTO') {
      return null;
    }

    if (pago.status === 'Pago') {
    throw new BadRequestException('Pagamento já foi confirmado');
    }

    pago.status = 'Pago';
    await this.pagamentoRepository.save(pago);

    for (const item of pago.pedido.itens) {
    await this.produtoRepository.decrement(
      { id: item.produto.id },
      'estoque',
      item.quantidade,
    );

    await this.produtoRepository.decrement(
      { id: item.produto.id },
      'estoqueReservado',
      item.quantidade,
    );

    const produtoAtualizado = await this.produtoRepository.findOne({
      where: { id: item.produto.id },
    });

    if (produtoAtualizado && produtoAtualizado.estoque <= 0) {
      produtoAtualizado.status = 'inativo';
      await this.produtoRepository.save(produtoAtualizado);
    }
    }
    pago.pedido.status = 'PAGO';
    await this.pedidoRepository.save(pago.pedido);
    return pago;
  }
}
