import { Injectable } from '@nestjs/common';
import { Endereco } from './enderecos.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class EnderecosService {
  constructor(
    @InjectRepository(Endereco)
    private enderecoRepository: Repository<Endereco>,
  ) {}

  async findAll(): Promise<Endereco[]> {
    return this.enderecoRepository.find();
  }

  async findOne(id: number): Promise<Endereco | null> {
    return this.enderecoRepository.findOneBy({ id });
  }

  async create(endereco: Partial<Endereco>): Promise<Endereco> {
    const novoEndereco = this.enderecoRepository.create(endereco);
    return this.enderecoRepository.save(novoEndereco);
  }

  async update(
    id: number,
    endereco: Partial<Endereco>,
  ): Promise<Endereco | null> {
    await this.enderecoRepository.update(id, endereco);
    return this.enderecoRepository.findOneBy({ id });
  }

  async delete(id: number): Promise<void> {
    await this.enderecoRepository.delete(id);
  }
}
