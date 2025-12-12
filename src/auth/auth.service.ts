import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { ClientesService } from '../modules/clientes/clientes.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private clientesService: ClientesService,
    private jwtService: JwtService,
  ) {}

  async register(data: { 
    nome: string; 
    email: string; 
    senha: string; 
    telefone?: string;
    role?: string;
  }) {

    const existe = await this.clientesService.findByEmail(data.email);
    if (existe) {
      throw new BadRequestException('Email já cadastrado');
    }

    const hash = await bcrypt.hash(data.senha, 10);

    const cliente = await this.clientesService.create({
    nome: data.nome,
    email: data.email,
    senha: hash,
    telefone: data.telefone,
    role: data.role || 'cliente',
  });

    const { senha, ...usuarioSeguro } = cliente;

    return {
      message: 'Usuário registrado com sucesso',
      usuario: usuarioSeguro,
    };
  }

  async login(credenciais: { email: string; senha: string }) {
    const cliente = await this.clientesService.findByEmail(credenciais.email);

    if (!cliente) {
      throw new UnauthorizedException('Email não encontrado');
    }

    const senhaOk = await bcrypt.compare(credenciais.senha, cliente.senha);
    if (!senhaOk) {
      throw new UnauthorizedException('Senha incorreta');
    }

    const token = this.jwtService.sign({
      sub: cliente.id,
      email: cliente.email,
      dataCadastro: cliente.data_cadastro,
      role: cliente.role,
    });

    const { senha, ...usuarioSeguro } = cliente;

    return {
      message: 'Login efetuado',
      token,
      usuario: usuarioSeguro,
    };
  }
}
