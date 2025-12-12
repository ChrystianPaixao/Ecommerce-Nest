import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categoria } from './categorias/categorias.entity';
import { Produto } from './produto/produto.entity';
import { Cliente } from './clientes/cliente.entity';
import { SeedService } from './seed.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Categoria, Produto, Cliente])
  ],
  providers: [SeedService],
})
export class SeedModule {}
