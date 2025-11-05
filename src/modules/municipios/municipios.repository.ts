import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MunicipiosEntity } from './entities/municipios.entity';

@Injectable()
export class MunicipioRepository {
  constructor(
    @InjectRepository(MunicipiosEntity)
    private readonly rep: Repository<MunicipiosEntity>,
  ) {}

  findAll() {
    return this.rep
      .createQueryBuilder('municipios')
      .orderBy('municipios.nombre', 'ASC')
      .getMany();
  }

  findOne(id: number) {
    return this.rep
      .createQueryBuilder('municipios')
      .where('municipios.id = :id', { id })
      .getOne();
  }

  findAllByIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('municipios')
      .where('municipios.id IN (:...ids)', { ids })
      .getMany();
  }
}
