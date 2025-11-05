import { Module } from '@nestjs/common';
import { ItensPedidosService } from './itens-pedidos.service';
import { ItensPedidosController } from './itens-pedidos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItensPedidos } from './item-pedidos.entity';
import { Produto } from '../produto/produto.entity';
import { Pedido } from '../pedidos/pedidos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ItensPedidos, Produto, Pedido])],
  providers: [ItensPedidosService],
  controllers: [ItensPedidosController]
})
export class ItensPedidosModule {}
