import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { ItensPedidosService } from './itens-pedidos.service';
import { ItensPedidos } from './item-pedidos.entity';

@Controller('itens-pedidos')
export class ItensPedidosController {
  constructor(private readonly itensPedidosService: ItensPedidosService) {}

  @Get()
  findAll(): Promise<ItensPedidos[]> {
    return this.itensPedidosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<ItensPedidos | null> {
    return this.itensPedidosService.findOne(id);
  }

  @Post('pedido/:pedidoId')
  create(
    @Param('pedidoId', ParseIntPipe) pedidoId: number,
    @Body() itemPedidos: { produtoId: number; quantidade: number },
  ): Promise<ItensPedidos | null> {
    return this.itensPedidosService.create(itemPedidos, pedidoId);
  }

  @Put(':id')
  update(
    @Body() itemPedidos: Partial<ItensPedidos>,
    @Param('id') id: number,
  ): Promise<ItensPedidos | null> {
    return this.itensPedidosService.update(id, itemPedidos);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.itensPedidosService.delete(id);
  }
}
