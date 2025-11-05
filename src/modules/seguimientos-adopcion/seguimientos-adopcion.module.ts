import { Module } from '@nestjs/common';
import { SeguimientosAdopcionResolver } from './seguimientos-adopcion.resolver';
import { SeguimientosAdopcionService } from './seguimientos-adopcion.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeguimientosAdopcionEntity } from './entities/seguimientos-adopcion.entity';
import { SeguimientosAdopcionRepository } from './seguimientos-adopcion.repository';

@Module({
  imports: [TypeOrmModule.forFeature([SeguimientosAdopcionEntity])],
  providers: [
    SeguimientosAdopcionService,
    SeguimientosAdopcionResolver,
    SeguimientosAdopcionRepository,
  ],
})
export class SeguimientosAdopcionModule {}
