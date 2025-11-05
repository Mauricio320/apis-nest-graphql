import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposPersonaEntity } from './entities/tipos-persona.entity';

@Injectable()
export class TiposPersonaRepository {
  constructor(
    @InjectRepository(TiposPersonaEntity)
    private readonly rep: Repository<TiposPersonaEntity>,
  ) {}
}
