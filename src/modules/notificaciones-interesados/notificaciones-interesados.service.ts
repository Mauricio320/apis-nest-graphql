import { Injectable } from '@nestjs/common';
import { NotificacionesInteresadosRepository } from './notificaciones-interesados.repository';

@Injectable()
export class NotificacionesInteresadosService {
  constructor(
    private readonly notificacionesInteresadosRepository: NotificacionesInteresadosRepository,
  ) {}
}
