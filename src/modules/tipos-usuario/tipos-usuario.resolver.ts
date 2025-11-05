import { Resolver } from '@nestjs/graphql';
import { TiposUsuarioService } from './tipos-usuario.service';

@Resolver()
export class TiposUsuarioResolver {
  constructor(private readonly tiposUsuarioService: TiposUsuarioService) {}
}
