import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn} from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity'


@Entity()
export class Perfile {
    @PrimaryGeneratedColumn() id: number;
    @Column() Primer_nombre: string;
    @Column() Apellido: string;
    @Column({ nullable: true}) Descripcion: string;
    @Column() usuarioId: number;
    @OneToOne(() => Usuario, (u) => u.perfile)
    @JoinColumn({ name: 'usuarioId'})
    usuario: Usuario;
}

