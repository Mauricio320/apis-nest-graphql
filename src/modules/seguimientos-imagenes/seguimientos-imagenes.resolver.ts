import { Resolver } from '@nestjs/graphql';
import { SeguimientosImagenesService } from './seguimientos-imagenes.service';

@Resolver()
export class SeguimientosImagenesResolver {
  constructor(
    private readonly seguimientosImagenesService: SeguimientosImagenesService,
  ) {}
}
