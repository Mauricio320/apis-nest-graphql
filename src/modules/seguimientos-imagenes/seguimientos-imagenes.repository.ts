import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeguimientosImagenesEntity } from './entities/seguimientos-imagenes.entity';

@Injectable()
export class SeguimientosImagenesRepository {
  constructor(
    @InjectRepository(SeguimientosImagenesEntity)
    private readonly rep: Repository<SeguimientosImagenesEntity>,
  ) {}
}
