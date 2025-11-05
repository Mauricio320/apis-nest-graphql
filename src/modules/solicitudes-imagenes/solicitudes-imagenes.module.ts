import { Module } from '@nestjs/common';
import { SolicitudesImagenesResolver } from './solicitudes-imagenes.resolver';
import { SolicitudesImagenesService } from './solicitudes-imagenes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SolicitudesImagenesEntity } from './entities/solicitudes-imagenes.entity';
import { SolicitudesImagenesRepository } from './solicitudes-imagenes.repository';

@Module({
  imports: [TypeOrmModule.forFeature([SolicitudesImagenesEntity])],
  providers: [
    SolicitudesImagenesService,
    SolicitudesImagenesResolver,
    SolicitudesImagenesRepository,
  ],
})
export class SolicitudesImagenesModule {}
