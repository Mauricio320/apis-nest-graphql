import { Module } from '@nestjs/common';
import { TiposUsuarioResolver } from './tipos-usuario.resolver';
import { TiposUsuarioService } from './tipos-usuario.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposUsuarioEntity } from './entities/tipos-usuario.entity';
import { TiposUsuarioRepository } from './tipos-usuario.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TiposUsuarioEntity])],
  providers: [
    TiposUsuarioService,
    TiposUsuarioResolver,
    TiposUsuarioRepository,
  ],
})
export class TiposUsuarioModule {}
