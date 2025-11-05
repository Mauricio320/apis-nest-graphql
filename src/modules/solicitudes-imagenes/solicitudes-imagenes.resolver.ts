import { Resolver } from '@nestjs/graphql';
import { SolicitudesImagenesService } from './solicitudes-imagenes.service';

@Resolver()
export class SolicitudesImagenesResolver {
  constructor(
    private readonly solicitudesImagenesService: SolicitudesImagenesService,
  ) {}
}
