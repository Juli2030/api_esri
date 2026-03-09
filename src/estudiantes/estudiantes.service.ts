import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { Curso } from '../cursos/entities/curso.entity';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';

@Injectable()
export class EstudiantesService {
  constructor(
    @InjectRepository(Estudiante)
    private estudiantesRepository: Repository<Estudiante>,
    @InjectRepository(Curso)
    private cursosRepository: Repository<Curso>,
  ) {}

  async create(dto: CreateEstudianteDto): Promise<Estudiante> {
    const estudiante = this.estudiantesRepository.create({
      Nombre: dto.Nombre,
      email: dto.email,
    });
    if (dto.cursoIds && dto.cursoIds.length > 0) {
      estudiante.cursos = await this.cursosRepository.findBy({
        id: In(dto.cursoIds),
      });
    }
    return this.estudiantesRepository.save(estudiante);
  }

  findAll(): Promise<Estudiante[]> {
    return this.estudiantesRepository.find({ relations: ['cursos'] });
  }

  async findOne(id: number): Promise<Estudiante> {
    const estudiante = await this.estudiantesRepository.findOne({
      where: { id },
      relations: ['cursos'],
    });
    if (!estudiante) throw new NotFoundException(`Estudiante #${id} no encontrado`);
    return estudiante;
  }

  async inscribir(estudianteId: number, cursoId: number): Promise<Estudiante> {
    const estudiante = await this.findOne(estudianteId);
    const curso = await this.cursosRepository.findOneBy({ id: cursoId });
    if (!curso) throw new NotFoundException(`Curso #${cursoId} no encontrado`);
    estudiante.cursos = [...(estudiante.cursos || []), curso];
    return this.estudiantesRepository.save(estudiante);
  }

  async desinscribir(estudianteId: number, cursoId: number): Promise<Estudiante> {
    const estudiante = await this.findOne(estudianteId);
    estudiante.cursos = estudiante.cursos.filter((c) => c.id !== cursoId);
    return this.estudiantesRepository.save(estudiante);
  }

  async update(id: number, dto: UpdateEstudianteDto): Promise<Estudiante> {
    await this.findOne(id);
    await this.estudiantesRepository.update(id, { Nombre: dto.Nombre, email: dto.email });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.estudiantesRepository.delete(id);
  }
}