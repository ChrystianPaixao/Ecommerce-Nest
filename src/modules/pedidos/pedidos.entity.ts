import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Cliente } from '../clientes/cliente.entity';
import { ItensPedidos } from './item-pedidos.entity';
import { Pagamento } from '../pagamentos/pagamentos.entity';

@Entity('pedidos')
export class Pedido {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cliente, (cliente) => cliente.pedidos)
  @JoinColumn({ name: 'clienteId' })
  cliente: Cliente;

  @Column()
  clienteId: number;

  @Column({
    type: 'enum',
    enum: ['CRIADO', 'AGUARDANDO_PAGAMENTO', 'PAGO', 'CANCELADO'],
    default: 'CRIADO',
  })
  status: string;

  @CreateDateColumn()
  dataCriacao: Date;

  @Column({ type: 'datetime' })
  dataAtualizacao: Date;

  @Column({ type: 'datetime', nullable: true })
  dataExpiracao: Date;

  @OneToMany(() => ItensPedidos, (itensPedido) => itensPedido.pedido)
    itens: ItensPedidos[];

  @OneToMany(() => Pagamento, (pagamento) => pagamento.pedido)
    pagamentos: Pagamento[];

}
