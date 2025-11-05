import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AlberguesEntity } from './entities/albergues.entity';

@Injectable()
export class AlberguesRepository {
  constructor(
    @InjectRepository(AlberguesEntity)
    private readonly rep: Repository<AlberguesEntity>,
  ) {}

  findAllByIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('albergues')
      .where('albergues.id IN (:...ids)', { ids })
      .getMany();
  }
}
