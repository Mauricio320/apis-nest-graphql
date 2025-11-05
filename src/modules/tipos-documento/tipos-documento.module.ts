import { Module } from '@nestjs/common';
import { TiposDocumentoResolver } from './tipos-documento.resolver';
import { TiposDocumentoService } from './tipos-documento.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposDocumentoEntity } from './entities/tipos-documento.entity';
import { TiposDocumentoRepository } from './tipos-documento.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TiposDocumentoEntity])],
  providers: [
    TiposDocumentoService,
    TiposDocumentoResolver,
    TiposDocumentoRepository,
  ],
})
export class TiposDocumentoModule {}
