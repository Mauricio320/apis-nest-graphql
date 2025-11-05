import { Module } from '@nestjs/common';
import { TiposPersonaResolver } from './tipos-persona.resolver';
import { TiposPersonaService } from './tipos-persona.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposPersonaEntity } from './entities/tipos-persona.entity';
import { TiposPersonaRepository } from './tipos-persona.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TiposPersonaEntity])],
  providers: [
    TiposPersonaService,
    TiposPersonaResolver,
    TiposPersonaRepository,
  ],
})
export class TiposPersonaModule {}
