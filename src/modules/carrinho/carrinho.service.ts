import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Carrinho } from '../carrinho/carrinho.entity';
import { CarrinhoItem } from './carrinho-item.entity';
import { Produto } from '../produto/produto.entity';

@Injectable()
export class CarrinhoService {

    constructor(
    @InjectRepository(Carrinho)
    private carrinhosRepository: Repository<Carrinho>,

    @InjectRepository(CarrinhoItem)
    private carrinhoItensRepository: Repository<CarrinhoItem>,

    @InjectRepository(Produto)
    private produtosRepository: Repository<Produto>,
  ) {}

    async obterCarrinhoDoCliente(clienteId: number): Promise<Carrinho> {
        let carrinho = await this.carrinhosRepository.findOne({
        where: { clienteId },
        relations: ['itens', 'itens.produto'],
        });

        if (!carrinho) {
        carrinho = this.carrinhosRepository.create({ clienteId });
        carrinho = await this.carrinhosRepository.save(carrinho);
        }

        return carrinho;
  }

  async adicionarProdutoCarrinho(clienteId: number, produtoId: number, quantidade: number ): Promise<Carrinho>{
    const produto = await this.produtosRepository.findOne({
        where: {id: produtoId, status: 'ativo'}
    })

    if(!produto){
        throw new BadRequestException('Produto não existe')
    }

    if(produto.estoque < quantidade){
        throw new BadRequestException(`sem estoque suficiente. Estoque disponivel ${produto.estoque}`);
    }

     const carrinho = await this.obterCarrinhoDoCliente(clienteId);

     const itemExistente = carrinho.itens?.find(item => item.produtoId === produtoId);

     if (itemExistente) {
      itemExistente.quantidade += quantidade;
      await this.carrinhoItensRepository.save(itemExistente);
    } else {
      const novoItem = this.carrinhoItensRepository.create({
        carrinhoId: carrinho.id,
        produtoId,
        quantidade,
        precoUnitario: produto.preco,
      });
      await this.carrinhoItensRepository.save(novoItem);
    }

    return this.obterCarrinhoDoCliente(clienteId);
  }

  async removerItem(clienteId: number, itemID: number): Promise<Carrinho>{
    const carrinho =  await this.carrinhoItensRepository.findOne({
    where: { id: itemID },
    relations: ['produto', 'carrinho']
  });

    if (!carrinho) {
    throw new BadRequestException('Item não encontrado');
  }

  if (carrinho.carrinho.clienteId !== clienteId) {
    throw new BadRequestException('Este item não pertence ao seu carrinho');
  }

   if (carrinho.produto) {
    await this.produtosRepository.update(
      carrinho.produto.id,
      { estoque: carrinho.produto.estoque + carrinho.quantidade }
    );
  }

    await this.carrinhoItensRepository.delete(itemID);

    return this.obterCarrinhoDoCliente(clienteId);
  }

  async atualizarQuantidade(clienteId: number, itemID:number, quantidade:number): Promise<Carrinho>{

    const item = await this.carrinhoItensRepository.findOne({
      where: {id: itemID},
      relations: ['produto']
    })

    if(!item){
      throw new BadRequestException('Produto não existe')
    }

    if(item.quantidade < quantidade){
      throw new BadRequestException(`sem estoque suficiente. Estoque disponivel ${item.produto.estoque}`);
    }

    item.produto.estoque -= quantidade;

    if (quantidade < item.quantidade) {
    const estoqueARestaurar = item.quantidade - quantidade;
    item.produto.estoque += estoqueARestaurar;
    }

    item.quantidade = quantidade;

    await this.produtosRepository.save(item.produto);

    await this.carrinhoItensRepository.save(item)

    return this.obterCarrinhoDoCliente(clienteId)
  }

  async limparCarrinho(clienteId:number): Promise<Carrinho>{
    const carrinho = await this.obterCarrinhoDoCliente(clienteId)

    if (carrinho.itens && carrinho.itens.length > 0) {
      await this.carrinhoItensRepository.delete({ carrinhoId: carrinho.id });
    }

    return this.obterCarrinhoDoCliente(clienteId)
  }
}


