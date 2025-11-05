import { Injectable } from '@nestjs/common';
import { SolicitudesAdopcionApadrinamientoRepository } from './solicitudes-adopcion-apadrinamiento.repository';

@Injectable()
export class SolicitudesAdopcionApadrinamientoService {
  constructor(
    private readonly solicitudesAdopcionApadrinamientoRepository: SolicitudesAdopcionApadrinamientoRepository,
  ) {}
}
