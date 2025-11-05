import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Cliente } from "../clientes/cliente.entity";

@Entity('enderecos')
export class Endereco {

     @PrimaryGeneratedColumn()
    id: number;

    @Column()
    endereco: string;

    @Column()
    cidade: string;

    @Column()
    estado: string;

    @Column()
    cep: string;

    @Column({ default: false })
    isPadrao: boolean;

    @ManyToOne(() => Cliente, (cliente) => cliente.enderecos)
    cliente: Cliente;

    @Column()
    clienteId: number;
}
