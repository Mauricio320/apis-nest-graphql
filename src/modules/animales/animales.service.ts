import { Injectable } from '@nestjs/common';
import { AnimalesRepository } from './animales.repository';
import { MunicipioRepository } from '../municipios/municipios.repository';
import { SexoAnimalRepository } from '../sexo-animal/sexo-animal.repository';
import { EspeciesRepository } from '../especies/especies.repository';
import { FilterAnimalInput } from './dto/animales.input';
import { AnimalesEntity } from './entities/animales.entity';

@Injectable()
export class AnimalesService {
  constructor(
    private readonly animalesRepository: AnimalesRepository,
    private readonly municipioRepository: MunicipioRepository,
    private readonly sexoAnimalRepository: SexoAnimalRepository,
    private readonly especiesRepository: EspeciesRepository,
  ) {}

  async findAll(filter: FilterAnimalInput) {
    return this.animalesRepository.findAll(filter as AnimalesEntity);
  }

  async findMunicipioById(id: number) {
    return this.municipioRepository.findOne(id);
  }

  async findSexoById(id: number) {
    return this.sexoAnimalRepository.findOne(id);
  }

  async findEspecieById(id: number) {
    return this.especiesRepository.findOne(id);
  }
}
