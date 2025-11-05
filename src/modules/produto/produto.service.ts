import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Like, Repository } from 'typeorm';
import { Produto } from './produto.entity';

@Injectable()
export class ProdutoService {
  constructor(
    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
  ) {}

  async findAll(): Promise<Produto[]> {
    return this.produtoRepository.find();
  }

  async findOne(id: number): Promise<Produto | null> {
    return this.produtoRepository.findOneBy({ id });
  }

  async create(produto: Partial<Produto>): Promise<Produto> {
    const novoProduto = this.produtoRepository.create(produto);
    return this.produtoRepository.save(novoProduto);
  }

  async update(id: number, produto: Partial<Produto>): Promise<Produto | null> {
    await this.produtoRepository.update(id, produto);
    return this.produtoRepository.findOneBy({ id });
  }

  async delete(id: number): Promise<void> {
    await this.produtoRepository.delete(id);
  }

  async buscarProdutos(filtros: {
    nome?: string;
    categoria?: number;
    precoMin?: number;
    precoMax?: number;
  }): Promise<Produto[]> {
    const where: any = { status: 'ativo' };

    if (filtros.nome) {
      where.nome = Like(`%${filtros.nome}%`);
    }

    if (filtros.categoria) {
      where.categoriaId = filtros.categoria;
    }

    if (filtros.precoMin || filtros.precoMax) {
      where.preco = Between(filtros.precoMin || 0, filtros.precoMax || 9999999);
    }

    return this.produtoRepository.find({
      where: where,
      relations: ['categoria'],
    });
  }
}
