import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstudiantesService } from './estudiantes.service';
import { EstudiantesController } from './estudiantes.controller';
import { Estudiante } from './entities/estudiante.entity';
import { Curso } from '../cursos/entities/curso.entity';  
@Module({
  imports: [TypeOrmModule.forFeature([Estudiante, Curso])], 
  controllers: [EstudiantesController],
  providers: [EstudiantesService],
})
export class EstudiantesModule {}