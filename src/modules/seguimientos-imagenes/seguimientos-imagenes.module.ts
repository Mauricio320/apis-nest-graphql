import { Module } from '@nestjs/common';
import { SeguimientosImagenesResolver } from './seguimientos-imagenes.resolver';
import { SeguimientosImagenesService } from './seguimientos-imagenes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeguimientosImagenesEntity } from './entities/seguimientos-imagenes.entity';
import { SeguimientosImagenesRepository } from './seguimientos-imagenes.repository';

@Module({
  imports: [TypeOrmModule.forFeature([SeguimientosImagenesEntity])],
  providers: [
    SeguimientosImagenesService,
    SeguimientosImagenesResolver,
    SeguimientosImagenesRepository,
  ],
})
export class SeguimientosImagenesModule {}
