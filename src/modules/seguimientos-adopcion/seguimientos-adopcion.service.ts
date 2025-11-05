import { Injectable } from '@nestjs/common';
import { SeguimientosAdopcionRepository } from './seguimientos-adopcion.repository';

@Injectable()
export class SeguimientosAdopcionService {
  constructor(
    private readonly seguimientosAdopcionRepository: SeguimientosAdopcionRepository,
  ) {}
}
