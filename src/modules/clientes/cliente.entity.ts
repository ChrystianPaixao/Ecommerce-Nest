import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Endereco } from '../enderecos/enderecos.entity';
import { Pedido } from '../pedidos/pedidos.entity';

@Entity('clientes')
export class Cliente {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({length:100, nullable:true})
    nome: string;

    @Column({unique: true, length: 255, nullable:true})
    email: string;

    @Column({unique: true, length: 255, nullable:true})
    senha: string;

    @Column({ length: 100, nullable: true})
    telefone: string;

    @CreateDateColumn()
    data_cadastro: Date;

    @UpdateDateColumn()
    data_atualizaçao: Date;

    @Column({ default: 'cliente' })
    role: string;

    @OneToMany(() => Endereco, (endereco) => endereco.cliente)
    enderecos: Endereco[];

    @OneToMany(() => Pedido, (pedido) => pedido.cliente)
    pedidos: Pedido[];
}
