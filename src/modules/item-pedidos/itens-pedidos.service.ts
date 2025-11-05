import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ItensPedidos } from './item-pedidos.entity';
import { Repository } from 'typeorm';
import { Pedido } from '../pedidos/pedidos.entity';
import { Produto } from '../produto/produto.entity';

@Injectable()
export class ItensPedidosService {
  constructor(
    @InjectRepository(ItensPedidos)
    private itensPedidosRepository: Repository<ItensPedidos>,

    @InjectRepository(Pedido)
    private pedidoRepository: Repository<Pedido>,

    @InjectRepository(Produto)
    private ProdutoRepository: Repository<Produto>,
  ) {}

  async findAll(): Promise<ItensPedidos[]> {
    return this.itensPedidosRepository.find({
      relations: ['produto', 'pedido'],
    });
  }

  async findOne(id: number): Promise<ItensPedidos | null> {
    return this.itensPedidosRepository.findOne({
      where: { id },
      relations: ['produto', 'pedido'],
    });
  }

  async create(
    itemPedido: Partial<ItensPedidos>,
    pedidoId: number,
  ): Promise<ItensPedidos> {
    const pedido = await this.pedidoRepository.findOneByOrFail({
      id: pedidoId,
    });

    if (pedido.status === 'PAGO') {
      throw new BadRequestException('Pedido já está finalizado');
    }

    if (!itemPedido.produtoId || !itemPedido.quantidade) {
      throw new BadRequestException('Produto ID e quantidade são obrigatórios');
    }

    const produto = await this.ProdutoRepository.findOneByOrFail({
      id: itemPedido.produtoId,
    });

    if (produto.status === 'inativo') {
      throw new BadRequestException(
        'Produto inativo não pode ser adicionado ao pedido',
      );
    }

    if (produto.estoque < itemPedido.quantidade) {
      throw new BadRequestException('Estoque insuficiente');
    }

    if (produto.estoque === 0) {
      produto.status = 'inativo';
      await this.ProdutoRepository.save(produto);
    }
    const novoItem = this.itensPedidosRepository.create({
      ...itemPedido,
      pedidoId: pedidoId,
    });

    return this.itensPedidosRepository.save(novoItem);
  }

  async update(
    id: number,
    itemPedido: Partial<ItensPedidos>,
  ): Promise<ItensPedidos | null> {
    await this.itensPedidosRepository.update(id, itemPedido);
    return this.itensPedidosRepository.findOneBy({ id });
  }

  async delete(id: number): Promise<void> {
    await this.itensPedidosRepository.delete(id);
  }
}
