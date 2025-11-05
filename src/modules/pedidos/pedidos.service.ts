import { BadRequestException, Injectable } from '@nestjs/common';
import { Pedido } from './pedidos.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Produto } from '../produto/produto.entity';

@Injectable()
export class PedidosService {
  constructor(
    @InjectRepository(Pedido)
    private pedidosRepository: Repository<Pedido>,

    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
  ) {}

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

  async findOne(id: number): Promise<Pedido | null> {
    return this.pedidosRepository.findOne({
      where: { id },
      relations: ['itens', 'itens.produto', 'cliente'],
    });
  }

  async create(clienteId: number): Promise<Pedido> {
    const novoPedido = this.pedidosRepository.create({
      clienteId,
      status: 'ABERTO',
    });
    return this.pedidosRepository.save(novoPedido);
  }

  async update(id: number, status: string): Promise<Pedido | null> {
    await this.pedidosRepository.update(id, { status });
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.pedidosRepository.delete(id);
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
