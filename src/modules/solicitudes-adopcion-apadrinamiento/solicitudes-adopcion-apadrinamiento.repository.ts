import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SolicitudesAdopcionApadrinamientoEntity } from './entities/solicitudes-adopcion-apadrinamiento.entity';

@Injectable()
export class SolicitudesAdopcionApadrinamientoRepository {
  constructor(
    @InjectRepository(SolicitudesAdopcionApadrinamientoEntity)
    private readonly rep: Repository<SolicitudesAdopcionApadrinamientoEntity>,
  ) {}
}
