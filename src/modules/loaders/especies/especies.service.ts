import { Injectable } from '@nestjs/common';
import { EspeciesRepository } from 'src/modules/especies/especies.repository';

@Injectable()
export class EspecieLoaderService {
  constructor(private readonly especiesRepository: EspeciesRepository) {}

  async findAllByIds(ids: number[]) {
    return this.especiesRepository.findAllByIds(ids);
  }
}
