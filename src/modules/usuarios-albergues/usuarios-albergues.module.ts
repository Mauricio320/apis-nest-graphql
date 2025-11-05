import { Module } from '@nestjs/common';
import { UsuariosAlberguesResolver } from './usuarios-albergues.resolver';
import { UsuariosAlberguesService } from './usuarios-albergues.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosAlberguesEntity } from './entities/usuarios-albergues.entity';
import { UsuariosAlberguesRepository } from './usuarios-albergues.repository';

@Module({
  imports: [TypeOrmModule.forFeature([UsuariosAlberguesEntity])],
  providers: [
    UsuariosAlberguesService,
    UsuariosAlberguesResolver,
    UsuariosAlberguesRepository,
  ],
})
export class UsuariosAlberguesModule {}
