import { Module } from '@nestjs/common';
import { AlberguesResolver } from './albergues.resolver';
import { AlberguesService } from './albergues.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlberguesEntity } from './entities/albergues.entity';
import { AlberguesRepository } from './albergues.repository';

@Module({
  imports: [TypeOrmModule.forFeature([AlberguesEntity])],
  providers: [AlberguesService, AlberguesResolver, AlberguesRepository],
})
export class AlberguesModule {}
