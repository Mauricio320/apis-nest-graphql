import { Injectable } from '@nestjs/common';
import { AlberguesRepository } from './albergues.repository';

@Injectable()
export class AlberguesService {
  constructor(private readonly alberguesRepository: AlberguesRepository) {}
}
