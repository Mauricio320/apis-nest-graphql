import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { SexoAnimalLoaderService } from './sexo-animal.service';
import { SexoAnimalEntity } from 'src/modules/sexo-animal/entities/sexo-animal.entity';

@Injectable({ scope: Scope.REQUEST })
export class SexoAnimalLoader {
  constructor(private readonly sexoAnimalService: SexoAnimalLoaderService) {}

  public readonly loader = new DataLoader<number, SexoAnimalEntity>(
    async (sexoAnimalIds: number[]) => {
      const sexoAnimales =
        await this.sexoAnimalService.findAllByIds(sexoAnimalIds);
      const map = new Map(sexoAnimales.map((e) => [e.id, e]));
      return sexoAnimalIds.map((id) => map.get(id) as SexoAnimalEntity);
    },
  );
}
