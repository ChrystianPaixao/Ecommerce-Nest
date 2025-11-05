import { Controller, Get, Put, Delete, Post, Param, Body, Query } from '@nestjs/common';
import { ProdutoService } from './produto.service';
import { Produto } from './produto.entity';

@Controller('produtos')
export class ProdutoController {
    constructor(private readonly produtoService: ProdutoService) {}

    @Get()
    findAll(): Promise<Produto[]> {
        return this.produtoService.findAll();
    }

    @Get('buscar')
    buscarFiltros(
        @Query('nome') nome?: string,
        @Query('categoria') categoria?: number,
        @Query('precoMin') precoMin?: number,
        @Query('precoMax') precoMax?: number
    ): Promise<Produto[]>{
        return this.produtoService.buscarProdutos({
            nome,
            categoria: categoria? Number(categoria): undefined,
            precoMin: precoMin? Number(precoMin): undefined,
            precoMax: precoMax? Number(precoMax): undefined
        });
    }

    @Get(':id')
    findOne(@Param('id') id: number): Promise<Produto | null> {
        return this.produtoService.findOne(id);
    }

    @Post()
    create(@Body() produto: Partial<Produto> ): Promise<Produto | null>{
        return this.produtoService.create(produto);
    }

    @Put(':id')
    update(@Body() produto: Partial<Produto>,@Param('id') id: number): Promise<Produto | null>{
        return this.produtoService.update(id, produto);
    }

    @Delete(':id')
    delete(@Param('id') id: number): Promise<void>{
        return this.produtoService.delete(id);
    }

    
    
}
