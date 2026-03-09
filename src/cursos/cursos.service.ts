import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Curso } from './entities/curso.entity';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';

@Injectable()
export class CursosService {
  constructor(
    @InjectRepository(Curso)
    private cursosRepository: Repository<Curso>,
  ) {}

  create(dto: CreateCursoDto): Promise<Curso> {
    const curso = this.cursosRepository.create(dto);
    return this.cursosRepository.save(curso);
  }

  findAll(): Promise<Curso[]> {
    return this.cursosRepository.find({ relations: ['estudiantes'] });
  }

  async findOne(id: number): Promise<Curso> {
    const curso = await this.cursosRepository.findOne({
      where: { id },
      relations: ['estudiantes'],
    });
    if (!curso) throw new NotFoundException(`Curso #${id} no encontrado`);
    return curso;
  }

  async update(id: number, dto: UpdateCursoDto): Promise<Curso> {
    await this.findOne(id);
    await this.cursosRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.cursosRepository.delete(id);
  }
}