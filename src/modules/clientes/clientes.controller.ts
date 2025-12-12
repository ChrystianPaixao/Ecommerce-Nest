import { Controller, Get, Post, Body, Param, Put, Delete, Request, UseGuards } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { Cliente } from './cliente.entity';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  findAll(): Promise<Cliente[]> {
    return this.clientesService.findAll();
  }

  @UseGuards(JwtAuthGuard) 
  @Get('me') 
  getMe(@Request() req): Promise<Cliente | null> {
    const userId = req.user.id;
    return this.clientesService.findOne(userId);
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
