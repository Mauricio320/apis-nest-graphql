import { Module } from '@nestjs/common';
import { SolicitudesAdopcionApadrinamientoResolver } from './solicitudes-adopcion-apadrinamiento.resolver';
import { SolicitudesAdopcionApadrinamientoService } from './solicitudes-adopcion-apadrinamiento.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SolicitudesAdopcionApadrinamientoEntity } from './entities/solicitudes-adopcion-apadrinamiento.entity';
import { SolicitudesAdopcionApadrinamientoRepository } from './solicitudes-adopcion-apadrinamiento.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([SolicitudesAdopcionApadrinamientoEntity]),
  ],
  providers: [
    SolicitudesAdopcionApadrinamientoService,
    SolicitudesAdopcionApadrinamientoResolver,
    SolicitudesAdopcionApadrinamientoRepository,
  ],
})
export class SolicitudesAdopcionApadrinamientoModule {}
