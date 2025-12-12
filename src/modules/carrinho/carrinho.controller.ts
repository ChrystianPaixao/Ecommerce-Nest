import { Controller, Get, Post, Delete, Patch, Body, Param, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { CarrinhoService } from './carrinho.service';
import { Carrinho } from './carrinho.entity';
import { JwtAuthGuard} from '../../auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard) 
@Roles('cliente','admin')
@Controller('carrinho')
export class CarrinhoController {

    constructor(private readonly carrinhosService: CarrinhoService) {}


    @Get()
    async meuCarrinho(@Request() req): Promise<Carrinho>{
        const clienteId = req.user.id;
        return this.carrinhosService.obterCarrinhoDoCliente(clienteId)
    }

    @Post('itens')
    async adicionarItem(
        @Request() req, 
        @Body() body: { produtoId: number; quantidade: number}):
        Promise<Carrinho>{
            const clienteId = req.user.id;
            return this.carrinhosService.adicionarProdutoCarrinho(clienteId, body.produtoId, body.quantidade)
        }
    
    @Delete('itens/:itemId')
    async removerItem(
        @Request() req,
        @Param('itemId', ParseIntPipe) itemId: number,):
        Promise<Carrinho> {
        const clienteId = req.user.id;
        return this.carrinhosService.removerItem(clienteId, itemId);
    }

    @Patch('itens/:itemId')
    async atualizarQuantidade(
        @Request() req,
        @Param('itemId', ParseIntPipe) itemId: number,
        @Body() body: { quantidade: number}):
        Promise<Carrinho>{
            const clienteId = req.user.id;
            return this.carrinhosService.atualizarQuantidade(clienteId, itemId, body.quantidade)
    }
    
    @Delete()
    async limparCarrinho(@Request() req): Promise<Carrinho> {
        const clienteId = req.user.id;
        return this.carrinhosService.limparCarrinho(clienteId);
    }
}
