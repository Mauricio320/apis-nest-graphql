import { Module } from '@nestjs/common';
import { AnimalesResolver } from './animales.resolver';
import { AnimalesService } from './animales.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimalesEntity } from './entities/animales.entity';
import { AnimalesRepository } from './animales.repository';
import { MunicipioRepository } from '../municipios/municipios.repository';
import { MunicipiosEntity } from '../municipios/entities/municipios.entity';
import { SexoAnimalEntity } from '../sexo-animal/entities/sexo-animal.entity';
import { SexoAnimalRepository } from '../sexo-animal/sexo-animal.repository';
import { EspeciesEntity } from '../especies/entities/especies.entity';
import { EspeciesRepository } from '../especies/especies.repository';
import { EspeciesService } from '../especies/especies.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AnimalesEntity,
      MunicipiosEntity,
      SexoAnimalEntity,
      EspeciesEntity,
    ]),
  ],
  providers: [
    AnimalesService,
    AnimalesResolver,
    AnimalesRepository,
    MunicipioRepository,
    SexoAnimalRepository,
    EspeciesRepository,
    EspeciesService,
  ],
})
export class AnimalesModule {}
