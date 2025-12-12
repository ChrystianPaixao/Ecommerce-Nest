import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../produto/produto.entity";
import { Pedido } from "../pedidos/pedidos.entity";

@Entity('itensPedidos')
export class ItensPedidos {
    
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Pedido, (pedido) => pedido.itens)
    @JoinColumn({ name: 'pedidoId' })
    pedido: Pedido;

    @Column()
    pedidoId: number;

    @ManyToOne(() => Produto)
    @JoinColumn({ name: 'produtoId' })
    produto: Produto;

    @Column()
    produtoId: number;

    @Column()
    quantidade: number;
    
    @Column('decimal', { precision: 10, scale: 2 })
    precoUnitario: number;
}
