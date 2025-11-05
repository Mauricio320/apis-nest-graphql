import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { TamanoAnimalLoaderService } from './tamano-animal.service';
import { TamanoAnimalEntity } from 'src/modules/tamano-animal/entities/tamano-animal.entity';

@Injectable({ scope: Scope.REQUEST })
export class TamanoAnimalLoader {
  constructor(
    private readonly tamanoAnimalService: TamanoAnimalLoaderService,
  ) {}

  public readonly loader = new DataLoader<number, TamanoAnimalEntity>(
    async (tamanoAnimalIds: number[]) => {
      const tamanoAnimales =
        await this.tamanoAnimalService.findAllByIds(tamanoAnimalIds);
      const map = new Map(tamanoAnimales.map((e) => [e.id, e]));
      return tamanoAnimalIds.map((id) => map.get(id) as TamanoAnimalEntity);
    },
  );
}
