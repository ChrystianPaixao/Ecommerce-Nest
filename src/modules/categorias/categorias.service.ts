import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './categorias.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  async findAll(): Promise<Categoria[]> {
    return this.categoriaRepository.find({
      where: { status: 'ativo' },
      relations: ['produtos'],
    });
  }

  async findOne(id: number): Promise<Categoria | null> {
    return this.categoriaRepository.findOne({
      where: { id },
      relations: ['produtos'],
    });
  }

  async create(categoria: Partial<Categoria>): Promise<Categoria> {
    const novoProduto = this.categoriaRepository.create(categoria);
    return this.categoriaRepository.save(novoProduto);
  }

  async update(
    id: number,
    categoria: Partial<Categoria>,
  ): Promise<Categoria | null> {
    await this.categoriaRepository.update(id, categoria);
    return this.categoriaRepository.findOneBy({ id });
  }

  async delete(id: number): Promise<void> {
    await this.categoriaRepository.delete(id);
  }
}
