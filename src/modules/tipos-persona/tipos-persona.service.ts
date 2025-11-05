import { Injectable } from '@nestjs/common';
import { TiposPersonaRepository } from './tipos-persona.repository';

@Injectable()
export class TiposPersonaService {
  constructor(
    private readonly tiposPersonaRepository: TiposPersonaRepository,
  ) {}
}
