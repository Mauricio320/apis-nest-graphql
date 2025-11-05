import { Injectable } from '@nestjs/common';
import { SexoAnimalRepository } from 'src/modules/sexo-animal/sexo-animal.repository';

@Injectable()
export class SexoAnimalLoaderService {
  constructor(private readonly sexoAnimalRepository: SexoAnimalRepository) {}

  async findAllByIds(ids: number[]) {
    return this.sexoAnimalRepository.findAllByIds(ids);
  }
}
