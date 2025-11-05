import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { Pedido } from './pedidos.entity';

@Controller('pedidos')
export class PedidosController {
  constructor(private readonly pedidosService: PedidosService) {}

  @Get()
  findAll(): Promise<Pedido[]> {
    return this.pedidosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Pedido | null> {
    return this.pedidosService.findOne(id);
  }

  @Patch(':id/confirmar-pagamento')
  confirmarPagamento(@Param('id', ParseIntPipe) id: number): Promise<Pedido | null>{
    return this.pedidosService.confirmarPagamento(id);
  }

  @Post()
  create(@Body() clienteId: { clienteId: number }): Promise<Pedido | null> {
    return this.pedidosService.create(clienteId.clienteId);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() status: {status: string},
  ): Promise<Pedido | null> {
    return this.pedidosService.update(id, status.status);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.pedidosService.delete(id);
  }
}
