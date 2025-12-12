import { Module } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { PedidosController } from './pedidos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pedido } from './pedidos.entity';
import { Produto } from '../produto/produto.entity';
import { ItensPedidos } from './item-pedidos.entity';
import { CarrinhoModule } from '../carrinho/carrinho.module';

@Module({
  imports: [TypeOrmModule.forFeature ([Pedido, Produto, ItensPedidos]),
  CarrinhoModule,
],
  providers: [PedidosService],
  controllers: [PedidosController]
})
export class PedidosModule {}
