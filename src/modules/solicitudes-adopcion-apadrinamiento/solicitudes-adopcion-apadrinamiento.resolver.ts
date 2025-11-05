import { Resolver } from '@nestjs/graphql';
import { SolicitudesAdopcionApadrinamientoService } from './solicitudes-adopcion-apadrinamiento.service';

@Resolver()
export class SolicitudesAdopcionApadrinamientoResolver {
  constructor(
    private readonly solicitudesAdopcionApadrinamientoService: SolicitudesAdopcionApadrinamientoService,
  ) {}
}
