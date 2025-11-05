import { Injectable } from '@nestjs/common';
import { MunicipioRepository } from './municipios.repository';

@Injectable()
export class MunicipiosService {
  constructor(private readonly municipiosRepository: MunicipioRepository) {}

  async findAll() {
    return this.municipiosRepository.findAll();
  }
}
