import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SolicitudesImagenesEntity } from './entities/solicitudes-imagenes.entity';

@Injectable()
export class SolicitudesImagenesRepository {
  constructor(
    @InjectRepository(SolicitudesImagenesEntity)
    private readonly rep: Repository<SolicitudesImagenesEntity>,
  ) {}
}
