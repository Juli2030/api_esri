import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';

@Controller('estudiantes')
export class EstudiantesController {
  constructor(private readonly estudiantesService: EstudiantesService) {}

  @Post()
  create(@Body() dto: CreateEstudianteDto) {
    return this.estudiantesService.create(dto);
  }

  @Get()
  findAll() {
    return this.estudiantesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.estudiantesService.findOne(+id);
  }

  @Post(':id/inscribir/:cursoId')
  inscribir(@Param('id') id: string, @Param('cursoId') cursoId: string) {
    return this.estudiantesService.inscribir(+id, +cursoId);
  }

  @Delete(':id/desinscribir/:cursoId')
  desinscribir(@Param('id') id: string, @Param('cursoId') cursoId: string) {
    return this.estudiantesService.desinscribir(+id, +cursoId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEstudianteDto) {
    return this.estudiantesService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.estudiantesService.remove(+id);
  }
}