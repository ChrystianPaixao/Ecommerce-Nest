import { Module } from '@nestjs/common';
import { PagamentosService } from './pagamentos.service';
import { PagamentosController } from './pagamentos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pagamento } from './pagamentos.entity';
import { Pedido } from '../pedidos/pedidos.entity';
import { Produto } from '../produto/produto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pagamento, Pedido, Produto])],
  providers: [PagamentosService],
  controllers: [PagamentosController]
})
export class PagamentosModule {}
