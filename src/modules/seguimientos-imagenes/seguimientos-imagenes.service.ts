import { Injectable } from '@nestjs/common';
import { SeguimientosImagenesRepository } from './seguimientos-imagenes.repository';

@Injectable()
export class SeguimientosImagenesService {
  constructor(
    private readonly seguimientosImagenesRepository: SeguimientosImagenesRepository,
  ) {}
}
