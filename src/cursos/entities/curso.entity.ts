import { Entity, PrimaryGeneratedColumn, Column, ManyToMany} from 'typeorm';
import { Estudiante} from '../../estudiantes/entities/estudiante.entity';

@Entity()
export class Curso {
    @PrimaryGeneratedColumn() id: number;
    @Column() titulo: string;
    @Column({ nullable: true}) descripcion: string;
    @ManyToMany(() => Estudiante, (s) => s.cursos)
    estudiantes: Estudiante[];
}
