import { Injectable } from '@nestjs/common';
import { MunicipioRepository } from 'src/modules/municipios/municipios.repository';

@Injectable()
export class MunicipioLoaderService {
  constructor(private readonly municipioRepository: MunicipioRepository) {}

  async findAllByIds(ids: number[]) {
    return this.municipioRepository.findAllByIds(ids);
  }
}
