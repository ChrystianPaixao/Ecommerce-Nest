import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Carrinho } from './carrinho.entity';
import { CarrinhoController } from './carrinho.controller';
import { CarrinhoService } from './carrinho.service';
import { CarrinhoItem } from './carrinho-item.entity';
import { Produto } from '../produto/produto.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Carrinho, CarrinhoItem, Produto])
    ],
    controllers: [CarrinhoController],
    providers: [CarrinhoService],
    exports: [CarrinhoService]
})
export class CarrinhoModule {}
