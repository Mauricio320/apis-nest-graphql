import { Module } from '@nestjs/common';
import { TiposVoluntarioResolver } from './tipos-voluntario.resolver';
import { TiposVoluntarioService } from './tipos-voluntario.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposVoluntarioEntity } from './entities/tipos-voluntario.entity';
import { TiposVoluntarioRepository } from './tipos-voluntario.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TiposVoluntarioEntity])],
  providers: [
    TiposVoluntarioService,
    TiposVoluntarioResolver,
    TiposVoluntarioRepository,
  ],
})
export class TiposVoluntarioModule {}
