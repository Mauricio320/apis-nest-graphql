import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EspeciesEntity } from './entities/especies.entity';

@Injectable()
export class EspeciesRepository {
  constructor(
    @InjectRepository(EspeciesEntity)
    private readonly rep: Repository<EspeciesEntity>,
  ) {}

  findAll() {
    return this.rep
      .createQueryBuilder('especies')
      .orderBy('especies.nombre', 'ASC')
      .getMany();
  }

  findOne(id: number) {
    return this.rep
      .createQueryBuilder('especies')
      .where('especies.id = :id', { id })
      .getOne();
  }

  findAllByIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('especies')
      .where('especies.id IN (:...ids)', { ids })
      .getMany();
  }
}
