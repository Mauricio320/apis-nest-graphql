import { Module } from '@nestjs/common';
import { MunicipiosResolver } from './municipios.resolver';
import { MunicipiosService } from './municipios.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MunicipiosEntity } from './entities/municipios.entity';
import { MunicipioRepository } from './municipios.repository';

@Module({
  imports: [TypeOrmModule.forFeature([MunicipiosEntity])],
  providers: [MunicipiosService, MunicipiosResolver, MunicipioRepository],
})
export class MunicipiosModule {}
