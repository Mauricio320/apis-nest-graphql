import { Module } from '@nestjs/common';
import { EspeciesResolver } from './especies.resolver';
import { EspeciesService } from './especies.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EspeciesEntity } from './entities/especies.entity';
import { EspeciesRepository } from './especies.repository';

@Module({
  imports: [TypeOrmModule.forFeature([EspeciesEntity])],
  providers: [EspeciesService, EspeciesResolver, EspeciesRepository],
})
export class EspeciesModule {}
