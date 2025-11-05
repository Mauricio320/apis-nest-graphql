import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TipoEdadAnimalEntity } from './entities/tipo-edad-animal.entity';

@Injectable()
export class TipoEdadAnimalRepository {
  constructor(
    @InjectRepository(TipoEdadAnimalEntity)
    private readonly rep: Repository<TipoEdadAnimalEntity>,
  ) {}

  findAllByIds(ids: number[]) {
    return this.rep
      .createQueryBuilder('tipo_edad_animal')
      .where('tipo_edad_animal.id IN (:...ids)', { ids })
      .getMany();
  }
}
