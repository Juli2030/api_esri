import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable} from 'typeorm';
import { Curso } from '../../cursos/entities/curso.entity';


@Entity()

export class Estudiante { 
    @PrimaryGeneratedColumn() id: number;
    @Column() Nombre: string;
    @Column({ unique: true }) email: string;
    @ManyToMany(() => Curso, (c) => c.estudiantes, { eager: true})
    @JoinTable({ name: 'estudiante_curso'})
    cursos: Curso[];
  
}
