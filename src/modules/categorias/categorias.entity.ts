import { Entity, Column, PrimaryGeneratedColumn, OneToMany} from 'typeorm';
import { Produto } from '../produto/produto.entity';

@Entity('categorias')
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({length: 100, unique:true})
    nome: string;

    @Column({type: 'text', nullable:true})
    descricao: string;

    @Column({ type:'enum', enum:['ativo', 'inativo'], default: 'ativo'})
    status: string;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produtos: Produto[];
}
