import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { Cliente } from './cliente.entity';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  findAll(): Promise<Cliente[]> {
    return this.clientesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Cliente | null> {
    return this.clientesService.findOne(id);
  }

  @Post()
  create(@Body() cliente: Partial<Cliente>): Promise<Cliente | null> {
    return this.clientesService.create(cliente)
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() cliente: Partial<Cliente>): Promise<Cliente | null> {
    return this.clientesService.update(id, cliente);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.clientesService.delete(id);
  }
  
}
