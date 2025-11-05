import { Injectable } from '@nestjs/common';
import { EspeciesRepository } from './especies.repository';

@Injectable()
export class EspeciesService {
  constructor(private readonly especiesRepository: EspeciesRepository) {}

  async findAll() {
    return this.especiesRepository.findAll();
  }
}
