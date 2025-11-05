import { Injectable } from '@nestjs/common';
import { TiposVoluntarioRepository } from './tipos-voluntario.repository';

@Injectable()
export class TiposVoluntarioService {
  constructor(
    private readonly tiposVoluntarioRepository: TiposVoluntarioRepository,
  ) {}
}
