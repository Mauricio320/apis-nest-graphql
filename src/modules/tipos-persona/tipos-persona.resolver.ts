import { Resolver } from '@nestjs/graphql';
import { TiposPersonaService } from './tipos-persona.service';

@Resolver()
export class TiposPersonaResolver {
  constructor(private readonly tiposPersonaService: TiposPersonaService) {}
}
