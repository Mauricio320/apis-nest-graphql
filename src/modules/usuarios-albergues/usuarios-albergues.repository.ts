import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsuariosAlberguesEntity } from './entities/usuarios-albergues.entity';

@Injectable()
export class UsuariosAlberguesRepository {
  constructor(
    @InjectRepository(UsuariosAlberguesEntity)
    private readonly rep: Repository<UsuariosAlberguesEntity>,
  ) {}
}
