import { Module } from '@nestjs/common';
import { TipoEdadAnimalResolver } from './tipo-edad-animal.resolver';
import { TipoEdadAnimalService } from './tipo-edad-animal.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoEdadAnimalEntity } from './entities/tipo-edad-animal.entity';
import { TipoEdadAnimalRepository } from './tipo-edad-animal.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TipoEdadAnimalEntity])],
  providers: [
    TipoEdadAnimalService,
    TipoEdadAnimalResolver,
    TipoEdadAnimalRepository,
  ],
})
export class TipoEdadAnimalModule {}
