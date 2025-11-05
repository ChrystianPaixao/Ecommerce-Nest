import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Cliente } from '../clientes/cliente.entity';
import { ItensPedidos } from '../item-pedidos/item-pedidos.entity';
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
    enum: ['ABERTO', 'AGUARDANDO_PAGAMENTO', 'PAGO', 'CANCELADO'],
    default: 'ABERTO',
  })
  status: string;

  @OneToMany(() => ItensPedidos, (itensPedido) => itensPedido.pedido)
    itens: ItensPedidos[];

  @OneToMany(() => Pagamento, (pagamento) => pagamento.pedido)
    pagamentos: Pagamento[];

}
