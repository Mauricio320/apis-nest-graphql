import { Injectable } from '@nestjs/common';
import { AlberguesRepository } from 'src/modules/albergues/albergues.repository';

@Injectable()
export class AlberguesLoaderService {
  constructor(private readonly alberguesRepository: AlberguesRepository) {}

  async findAllByIds(ids: number[]) {
    return this.alberguesRepository.findAllByIds(ids);
  }
}
