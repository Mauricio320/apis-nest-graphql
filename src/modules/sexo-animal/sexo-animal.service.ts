import { Injectable } from '@nestjs/common';
import { SexoAnimalRepository } from './sexo-animal.repository';

@Injectable()
export class SexoAnimalService {
  constructor(private readonly sexoAnimalRepository: SexoAnimalRepository) {}

  async findAll() {
    return this.sexoAnimalRepository.findAll();
  }
}
