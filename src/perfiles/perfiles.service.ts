import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Perfile } from './entities/perfile.entity';
import { CreatePerfileDto } from './dto/create-perfile.dto';
import { UpdatePerfileDto } from './dto/update-perfile.dto';

@Injectable()
export class PerfilesService {
  constructor(
    @InjectRepository(Perfile)
    private perfilesRepository: Repository<Perfile>,
  ) {}

  create(dto: CreatePerfileDto): Promise<Perfile> {
    const perfile = this.perfilesRepository.create(dto);
    return this.perfilesRepository.save(perfile);
  }

  findAll(): Promise<Perfile[]> {
    return this.perfilesRepository.find({ relations: ['usuario'] });
  }

  async findOne(id: number): Promise<Perfile> {
    const perfile = await this.perfilesRepository.findOne({
      where: { id },
      relations: ['usuario'],
    });
    if (!perfile) throw new NotFoundException(`Perfil #${id} no encontrado`);
    return perfile;
  }

  async update(id: number, dto: UpdatePerfileDto): Promise<Perfile> {
    await this.findOne(id);
    await this.perfilesRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.perfilesRepository.delete(id);
  }
}