import { Resolver } from '@nestjs/graphql';
import { TiposVoluntarioService } from './tipos-voluntario.service';

@Resolver()
export class TiposVoluntarioResolver {
  constructor(
    private readonly tiposVoluntarioService: TiposVoluntarioService,
  ) {}
}
