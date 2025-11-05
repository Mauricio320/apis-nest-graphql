import { Resolver } from '@nestjs/graphql';
import { UsuariosAlberguesService } from './usuarios-albergues.service';

@Resolver()
export class UsuariosAlberguesResolver {
  constructor(
    private readonly usuariosAlberguesService: UsuariosAlberguesService,
  ) {}
}
