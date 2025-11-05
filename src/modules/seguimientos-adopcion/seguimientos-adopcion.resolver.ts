import { Resolver } from '@nestjs/graphql';
import { SeguimientosAdopcionService } from './seguimientos-adopcion.service';

@Resolver()
export class SeguimientosAdopcionResolver {
  constructor(
    private readonly seguimientosAdopcionService: SeguimientosAdopcionService,
  ) {}
}
