import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn} from 'typeorm';
import { Categoria } from '../categorias/categorias.entity';

@Entity('produtos')
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({length:100})
    nome: string;

    @Column({type: 'text', nullable:true})
    descricao: string;

    @Column({type: 'decimal', nullable:true})
    preco: number;

    @Column({default: 0})
    estoque: number;

    @Column({ default: 0 })
    estoqueReservado: number;

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos)
    @JoinColumn({ name: 'categoria_id' })
    categoria: Categoria;

    @Column({ name: 'categoria_id' })
    categoriaId: number;

    @Column({ type:'enum', enum:['ativo', 'inativo'], default: 'ativo'})
    status: string;

    @Column({nullable:true})
    imagem: string;

}
