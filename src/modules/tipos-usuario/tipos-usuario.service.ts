import { Injectable } from '@nestjs/common';
import { TiposUsuarioRepository } from './tipos-usuario.repository';

@Injectable()
export class TiposUsuarioService {
  constructor(
    private readonly tiposUsuarioRepository: TiposUsuarioRepository,
  ) {}
}
