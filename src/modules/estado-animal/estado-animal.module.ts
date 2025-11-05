import { Module } from '@nestjs/common';
import { EstadoAnimalResolver } from './estado-animal.resolver';
import { EstadoAnimalService } from './estado-animal.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstadoAnimalEntity } from './entities/estado-animal.entity';
import { EstadoAnimalRepository } from './estado-animal.repository';

@Module({
  imports: [TypeOrmModule.forFeature([EstadoAnimalEntity])],
  providers: [
    EstadoAnimalService,
    EstadoAnimalResolver,
    EstadoAnimalRepository,
  ],
})
export class EstadoAnimalModule {}
