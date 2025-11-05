import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeguimientosAdopcionEntity } from './entities/seguimientos-adopcion.entity';

@Injectable()
export class SeguimientosAdopcionRepository {
  constructor(
    @InjectRepository(SeguimientosAdopcionEntity)
    private readonly rep: Repository<SeguimientosAdopcionEntity>,
  ) {}
}
