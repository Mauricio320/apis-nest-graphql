import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspeciesEntity } from '../especies/entities/especies.entity';
import { EspecieLoaderService } from './especies/especies.service';
import { EspeciesRepository } from '../especies/especies.repository';
import { EspecieLoader } from './especies/especies.loader';
import { SexoAnimalEntity } from '../sexo-animal/entities/sexo-animal.entity';
import { SexoAnimalLoaderService } from './sexo-animal/sexo-animal.service';
import { SexoAnimalRepository } from '../sexo-animal/sexo-animal.repository';
import { SexoAnimalLoader } from './sexo-animal/sexo-animal.loader';
import { MunicipiosEntity } from '../municipios/entities/municipios.entity';
import { MunicipioLoaderService } from './municipios/municipios.service';
import { MunicipioRepository } from '../municipios/municipios.repository';
import { MunicipioLoader } from './municipios/municipios.loader';
import { TamanoAnimalEntity } from '../tamano-animal/entities/tamano-animal.entity';
import { TamanoAnimalLoaderService } from './tamano-animal/tamano-animal.service';
import { TamanoAnimalRepository } from '../tamano-animal/tamano-animal.repository';
import { TamanoAnimalLoader } from './tamano-animal/tamano-animal.loader';
import { TipoEdadAnimalEntity } from '../tipo-edad-animal/entities/tipo-edad-animal.entity';
import { TipoEdadAnimalLoaderService } from './tipo-edad-animal/tipo-edad-animal.service';
import { TipoEdadAnimalRepository } from '../tipo-edad-animal/tipo-edad-animal.repository';
import { TipoEdadAnimalLoader } from './tipo-edad-animal/tipo-edad-animal.loader';
import { AnimalAlbergueEntity } from '../animal-albergue/entities/animal-albergue.entity';
import { AnimalAlbergueLoaderService } from './animal-albergue/animal-albergue.service';
import { AnimalAlbergueRepository } from '../animal-albergue/animal-albergue.repository';
import { AnimalAlbergueLoader } from './animal-albergue/animal-albergue.loader';
import { AlberguesEntity } from '../albergues/entities/albergues.entity';
import { AlberguesLoaderService } from './albergues/albergues.service';
import { AlberguesRepository } from '../albergues/albergues.repository';
import { AlberguesLoader } from './albergues/albergues.loader';
import { EstadoAnimalEntity } from '../estado-animal/entities/estado-animal.entity';
import { EstadoAnimalLoaderService } from './estado-animal/estado-animal.service';
import { EstadoAnimalRepository } from '../estado-animal/estado-animal.repository';
import { EstadoAnimalLoader } from './estado-animal/estado-animal.loader';

const loaders = [
  EspecieLoader,
  SexoAnimalLoader,
  MunicipioLoader,
  TamanoAnimalLoader,
  TipoEdadAnimalLoader,
  AnimalAlbergueLoader,
  AlberguesLoader,
  EstadoAnimalLoader,
];

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([
      EspeciesEntity,
      SexoAnimalEntity,
      MunicipiosEntity,
      TamanoAnimalEntity,
      TipoEdadAnimalEntity,
      AnimalAlbergueEntity,
      AlberguesEntity,
      EstadoAnimalEntity,
    ]),
  ],
  providers: [
    SexoAnimalLoaderService,
    SexoAnimalRepository,
    EspecieLoaderService,
    EspeciesRepository,
    MunicipioLoaderService,
    MunicipioRepository,
    TamanoAnimalLoaderService,
    TamanoAnimalRepository,
    TipoEdadAnimalLoaderService,
    TipoEdadAnimalRepository,
    AnimalAlbergueLoaderService,
    AnimalAlbergueRepository,
    AlberguesLoaderService,
    AlberguesRepository,
    EstadoAnimalLoaderService,
    EstadoAnimalRepository,
    ...loaders,
  ],
  exports: loaders,
})
export class LoaderModule {}
