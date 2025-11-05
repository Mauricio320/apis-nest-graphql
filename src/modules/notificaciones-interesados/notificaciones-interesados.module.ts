import { Module } from '@nestjs/common';
import { NotificacionesInteresadosResolver } from './notificaciones-interesados.resolver';
import { NotificacionesInteresadosService } from './notificaciones-interesados.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificacionesInteresadosEntity } from './entities/notificaciones-interesados.entity';
import { NotificacionesInteresadosRepository } from './notificaciones-interesados.repository';

@Module({
  imports: [TypeOrmModule.forFeature([NotificacionesInteresadosEntity])],
  providers: [
    NotificacionesInteresadosService,
    NotificacionesInteresadosResolver,
    NotificacionesInteresadosRepository,
  ],
})
export class NotificacionesInteresadosModule {}
