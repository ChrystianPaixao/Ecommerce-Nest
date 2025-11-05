import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Pedido } from "../pedidos/pedidos.entity";

@Entity('pagamentos')
export class Pagamento{

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Pedido, (pedido) =>pedido.pagamentos)
    @JoinColumn({name: 'pedidoId'})
    pedido: Pedido;

    @Column()
    pedidoId: number;

    @Column({
        type: 'enum',
        enum: ['Cartao', 'Boleto', 'PIX'],
        default: 'Cartao'
    })
    metodo: string;

    @Column({
        type: 'enum',
        enum: ['Pendente', 'Pago', 'Cancelado'],
        default: 'Pendente'
    })
    status: string;

    @Column({type: 'decimal', nullable:true})
    valor: number;

    @CreateDateColumn()
    data_cadastro: Date;
    
    @UpdateDateColumn()
    data_atualizaçao: Date;
}
