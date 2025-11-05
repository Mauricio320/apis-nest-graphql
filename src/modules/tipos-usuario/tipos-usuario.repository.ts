import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposUsuarioEntity } from './entities/tipos-usuario.entity';

@Injectable()
export class TiposUsuarioRepository {
  constructor(
    @InjectRepository(TiposUsuarioEntity)
    private readonly rep: Repository<TiposUsuarioEntity>,
  ) {}
}
