import { Entity, PrimaryGeneratedColumn, Column, OneToOne, } from 'typeorm';
import { Perfile } from '../../perfiles/entities/perfile.entity';

@Entity()
export class Usuario {
    @PrimaryGeneratedColumn() id: number;
    @Column() username: string;
    @Column () email: string;
    @Column() password: string;
    @Column({ default: 'usuario'}) role : string;
    @OneToOne(() => Perfile, (p) => p.usuario, { cascade: true})
    perfile: Perfile;
}

