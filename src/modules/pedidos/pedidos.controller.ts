import {
  Body, Controller, Delete, Request,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { Pedido } from './pedidos.entity';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('pedidos')
export class PedidosController {
  constructor(private readonly pedidosService: PedidosService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  findAll(): Promise<Pedido[]> {
    return this.pedidosService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('cliente')
  @Get('meus-pedidos')
  getMe(@Request() req): Promise<Pedido[]> {
    const userId = req.user.id;
    return this.pedidosService.buscarClienteId(userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('cliente', 'admin')
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Request() req
  ): Promise<Pedido | null> {
    const userRole = req.user.role;
    const clienteId = req.user.id;
    
    const pedido = this.pedidosService.findOne(id);
      
    return pedido;
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('cliente')
  @Post('do-carrinho')
  async criarPedidoDoCarrinho(@Request() req): Promise<Pedido | null> {
    const clienteId = req.user.id;
    return this.pedidosService.criarPedidoCarrinho(clienteId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('cliente')
  @Patch(':id/confirmar-pagamento')
  confirmarPagamento(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Pedido | null> {
    return this.pedidosService.confirmarPagamento(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('cliente')
  @Post()
  create(@Request()req ): Promise<Pedido | null> {
    const clienteId = req.user.id
    return this.pedidosService.create(clienteId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('cliente')
  @ Patch(':id/checkout')
  checkout(@Param('id', ParseIntPipe) id: number,
  @Request() req): Promise<Pedido | null>{
    const clienteId = req.user.id
    return this.pedidosService.checkout(clienteId, id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status: string }
  ): Promise<Pedido | null> {
    return this.pedidosService.update(id, body.status);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('cliente')
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number, @Request() req): Promise<Pedido | null> {
    const clienteId = req.user.id
    return this.pedidosService.deleteCliente(clienteId, id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete('admin/:id')
  deleteAdmin(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.pedidosService.deleteAdmin(id);
  }
}
