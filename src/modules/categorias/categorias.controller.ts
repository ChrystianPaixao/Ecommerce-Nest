import { Controller, Get, Put, Delete, Post, Param, Body } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { Categoria } from './categorias.entity';

@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriaService: CategoriasService) {}

  @Get()
  findAll(): Promise<Categoria[]> {
    return this.categoriaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Categoria | null> {
    return this.categoriaService.findOne(id);
  }

  @Post()
  create(@Body() categoria: Partial<Categoria>): Promise<Categoria | null> {
    return this.categoriaService.create(categoria);
  }

  @Put(':id')
  update(
    @Body() categoria: Partial<Categoria>,
    @Param('id') id: number,
  ): Promise<Categoria | null> {
    return this.categoriaService.update(id, categoria);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.categoriaService.delete(id);
  }
}
