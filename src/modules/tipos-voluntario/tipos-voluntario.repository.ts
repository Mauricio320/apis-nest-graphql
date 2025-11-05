import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposVoluntarioEntity } from './entities/tipos-voluntario.entity';

@Injectable()
export class TiposVoluntarioRepository {
  constructor(
    @InjectRepository(TiposVoluntarioEntity)
    private readonly rep: Repository<TiposVoluntarioEntity>,
  ) {}
}
