import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { PagamentosService } from './pagamentos.service';
import { Pagamento } from './pagamentos.entity';
import { PedidosService } from '../pedidos/pedidos.service';
import { JwtAuthGuard} from '../../auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard) 
@Roles('cliente','admin')
@Controller('pagamentos')
export class PagamentosController {
    constructor(private readonly pagamentoService: PagamentosService
    ){}

    @Get()
    findAll(): Promise<Pagamento[]>{
        return this.pagamentoService.findAll();
    }

    @Patch(':id/cancelar')
    cancelar(@Param('id', ParseIntPipe) id: number): Promise<Pagamento | null> {
    return this.pagamentoService.cancelar(id);
    }
    @Patch(':id/pagar')
    pagar(@Param('id', ParseIntPipe) id: number): Promise<Pagamento | null> {
    return this.pagamentoService.pago(id);
    }

    @Get(':id')
    findOne(@Param("id") id: number): Promise<Pagamento| null>{
        return this.pagamentoService.findOne(id);
    }

    @Post('pedidos/:pedidoId')
    create(
        @Param('pedidoId', ParseIntPipe) pedidoId: number,
        @Body() pagamento: Partial<Pagamento>
    ): Promise<Pagamento | null>{
    return this.pagamentoService.create(pedidoId, pagamento);
    }

    @Put(':id')
    update(@Param('id') id: number,@Body() pagamento: Partial<Pagamento>): Promise<Pagamento | null>{
        return this.pagamentoService.update(id, pagamento);
    }

    @Delete(':id')
    delete(@Param('id') id: number): Promise<void>{
        return this.pagamentoService.delete(id);
    }
}