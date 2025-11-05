import {Body,Controller,Delete,Get,Param,Post,Put,} from '@nestjs/common';
import { EnderecosService } from './enderecos.service';
import { Endereco } from './enderecos.entity';

@Controller('enderecos')
export class EnderecosController {
  constructor(private readonly enderecosService: EnderecosService) {}

  @Get()
  findAll(): Promise<Endereco[]> {
    return this.enderecosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Endereco | null> {
    return this.enderecosService.findOne(id);
  }

  @Post()
  create(@Body() endereco: Partial<Endereco>): Promise<Endereco | null> {
    return this.enderecosService.create(endereco);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() endereco: Partial<Endereco>,
  ): Promise<Endereco | null> {
    return this.enderecosService.update(id, endereco);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.enderecosService.delete(id);
  }
}
