import { Injectable } from '@nestjs/common';
import { UsuariosAlberguesRepository } from './usuarios-albergues.repository';

@Injectable()
export class UsuariosAlberguesService {
  constructor(
    private readonly usuariosAlberguesRepository: UsuariosAlberguesRepository,
  ) {}
}
