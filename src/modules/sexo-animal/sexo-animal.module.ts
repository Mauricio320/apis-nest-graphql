import { Module } from '@nestjs/common';
import { SexoAnimalResolver } from './sexo-animal.resolver';
import { SexoAnimalService } from './sexo-animal.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SexoAnimalEntity } from './entities/sexo-animal.entity';
import { SexoAnimalRepository } from './sexo-animal.repository';

@Module({
  imports: [TypeOrmModule.forFeature([SexoAnimalEntity])],
  providers: [SexoAnimalService, SexoAnimalResolver, SexoAnimalRepository],
})
export class SexoAnimalModule {}
