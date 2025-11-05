import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificacionesInteresadosEntity } from './entities/notificaciones-interesados.entity';

@Injectable()
export class NotificacionesInteresadosRepository {
  constructor(
    @InjectRepository(NotificacionesInteresadosEntity)
    private readonly rep: Repository<NotificacionesInteresadosEntity>,
  ) {}
}
