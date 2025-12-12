import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './categorias/categorias.entity';
import { Produto } from './produto/produto.entity';
import { Cliente } from './clientes/cliente.entity';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepo: Repository<Categoria>,

    @InjectRepository(Produto)
    private produtoRepo: Repository<Produto>,

    @InjectRepository(Cliente)
    private clienteRepo: Repository<Cliente>,
  ) {}

  async onApplicationBootstrap() {
    await this.runSeed();
  }

  private async runSeed() {
    await this.seedCategorias();
    await this.seedProdutos();
    await this.seedClientes();
  }

  private async seedCategorias() {
    const count = await this.categoriaRepo.count();
    if (count > 0) return;

    const categorias = [
      { nome: 'Iluminação', descricao: 'Produtos de luz e luminárias', status: 'ativo' },
      { nome: 'Eletrônicos', descricao: 'Equipamentos gerais', status: 'ativo' },
      { nome: 'Casa e Decoração', descricao: 'Itens para o lar', status: 'ativo' },
    ];

    await this.categoriaRepo.save(categorias);
  }

  private async seedProdutos() {
    const count = await this.produtoRepo.count();
    if (count > 0) return;

    const categorias = await this.categoriaRepo.find();

    const produtos = [
      {
        nome: 'Luminária de Mesa Moderna',
        descricao: 'Luminária de LED com design minimalista e controle de intensidade',
        preco: 190,
        estoque: 20,
        estoqueReservado: 0,
        categoria: categorias.find(c => c.nome === 'Iluminação'),
        imagem: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop',
        status: 'ativo',
      },
      {
        nome: 'Smartwatch Fit Pro',
        descricao: 'Relógio inteligente com monitoramento de saúde',
        preco: 350,
        estoque: 10,
        categoria: categorias.find(c => c.nome === 'Eletrônicos'),
        imagem: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop',
        status: 'ativo',
      },
      {
        nome: 'Cadeira Gamer',
        descricao: 'Cadeira ergonômica com apoio lombar',
        preco: 1200,
        estoque: 5,
        categoria: categorias.find(c => c.nome === 'Casa e Decoração'),
        imagem: 'https://images.unsplash.com/photo-1585559605151-a3f3290bc9b5?w=500&h=500&fit=crop',
        status: 'ativo',
      }
    ];

    await this.produtoRepo.save(produtos);
  }

  private async seedClientes() {
    const count = await this.clienteRepo.count();
    if (count > 0) return;

    const lista = [
      {
        nome: 'Chrystian Paixão',
        email: 'chrystian@teste.com',
        senha: '123',
        telefone: '11999999999',
        role: 'cliente',
      },
      {
        nome: 'Usuário Demonstração',
        email: 'demo@teste.com',
        senha: '123',
        telefone: '11988888888',
        role: 'admin',
      }
    ];

    await this.clienteRepo.save(lista);
  }
}