import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Carrinho } from './carrinho.entity';
import { Produto } from '../produto/produto.entity';

@Entity('carrinho-itens')
export class CarrinhoItem {

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Carrinho, (carrinho) => carrinho.itens, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'carrinhoId' })
  carrinho: Carrinho;

  @Column()
  carrinhoId: number;

  @ManyToOne(() => Produto, { eager: true })
  @JoinColumn({ name: 'produtoId' })
  produto: Produto;

  @Column()
  produtoId: number;

  @Column()
  quantidade: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precoUnitario: number;
}
