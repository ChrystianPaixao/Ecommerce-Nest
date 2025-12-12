import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './cliente.entity';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private clientesRepository: Repository<Cliente>,
  ) {}

  async findAll(): Promise<Cliente[]> {
    return this.clientesRepository.find();
  }

  async findOne(id: number): Promise<Cliente | null> {
    return this.clientesRepository.findOneBy({ id });
  }

  async create(cliente: Partial<Cliente>): Promise<Cliente> {
    const novoCliente = this.clientesRepository.create(cliente);
    return this.clientesRepository.save(novoCliente);
  }

  async update(id: number, cliente: Partial<Cliente>): Promise<Cliente | null> {
    await this.clientesRepository.update(id, cliente);
    return this.clientesRepository.findOneBy({ id });
  }

  async delete(id: number): Promise<void> {
    await this.clientesRepository.delete(id);
  }

async findByEmail(email: string): Promise<Cliente | null> {
  return this.clientesRepository.findOne({ where: { email } });
}

}
