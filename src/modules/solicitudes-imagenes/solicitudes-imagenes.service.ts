import { Injectable } from '@nestjs/common';
import { SolicitudesImagenesRepository } from './solicitudes-imagenes.repository';

@Injectable()
export class SolicitudesImagenesService {
  constructor(
    private readonly solicitudesImagenesRepository: SolicitudesImagenesRepository,
  ) {}
}
