import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Cliente } from '../clientes/cliente.entity';
import { CarrinhoItem } from './carrinho-item.entity';

@Entity('carrinho')
export class Carrinho {

    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => Cliente)
    @JoinColumn({ name: 'clienteId' })
    cliente: Cliente;

    @Column()
    clienteId: number;

    @OneToMany(() => CarrinhoItem, (item) => item.carrinho, {
    cascade: true,
    eager: true,
    })
    itens: CarrinhoItem[];

    @CreateDateColumn()
    dataCriacao: Date;

    @UpdateDateColumn()
    dataAtualizacao: Date;
}
