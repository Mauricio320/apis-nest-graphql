import { Module } from '@nestjs/common';
import { TamanoAnimalResolver } from './tamano-animal.resolver';
import { TamanoAnimalService } from './tamano-animal.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TamanoAnimalEntity } from './entities/tamano-animal.entity';
import { TamanoAnimalRepository } from './tamano-animal.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TamanoAnimalEntity])],
  providers: [
    TamanoAnimalService,
    TamanoAnimalResolver,
    TamanoAnimalRepository,
  ],
})
export class TamanoAnimalModule {}
