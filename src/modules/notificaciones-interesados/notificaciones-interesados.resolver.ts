import { Resolver } from '@nestjs/graphql';
import { NotificacionesInteresadosService } from './notificaciones-interesados.service';

@Resolver()
export class NotificacionesInteresadosResolver {
  constructor(
    private readonly notificacionesInteresadosService: NotificacionesInteresadosService,
  ) {}
}
