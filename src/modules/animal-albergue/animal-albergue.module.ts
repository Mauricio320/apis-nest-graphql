import { Module } from '@nestjs/common';
import { AnimalAlbergueResolver } from './animal-albergue.resolver';
import { AnimalAlbergueService } from './animal-albergue.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimalAlbergueEntity } from './entities/animal-albergue.entity';
import { AnimalAlbergueRepository } from './animal-albergue.repository';

@Module({
  imports: [TypeOrmModule.forFeature([AnimalAlbergueEntity])],
  providers: [
    AnimalAlbergueService,
    AnimalAlbergueResolver,
    AnimalAlbergueRepository,
  ],
})
export class AnimalAlbergueModule {}
