import { Module } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { PedidosController } from './pedidos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pedido } from './pedidos.entity';
import { Produto } from '../produto/produto.entity';

@Module({
  imports: [TypeOrmModule.forFeature ([Pedido, Produto])],
  providers: [PedidosService],
  controllers: [PedidosController]
})
export class PedidosModule {}
