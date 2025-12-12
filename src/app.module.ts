import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientesModule } from './modules/clientes/clientes.module';
import { ProdutoModule } from './modules/produto/produto.module';
import { CategoriasModule } from './modules/categorias/categorias.module';
import { EnderecosModule } from './modules/enderecos/enderecos.module';
import { PedidosModule } from './modules/pedidos/pedidos.module';
import { PagamentosModule } from './modules/pagamentos/pagamentos.module';
import { AuthModule } from './auth/auth.module';
import { ScheduleModule } from '@nestjs/schedule';
import { CarrinhoModule } from './modules/carrinho/carrinho.module';
import { SeedModule } from './modules/seed.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: false,
      }),
      inject: [ConfigService],
    }),
    
    ClientesModule,
    
    ProdutoModule,
    
    CategoriasModule,
    
    EnderecosModule,
    
    PedidosModule,

    PagamentosModule,

    AuthModule,

    CarrinhoModule,

    SeedModule, 

  ],
  providers: [],
  controllers: [],
})
export class AppModule {}
