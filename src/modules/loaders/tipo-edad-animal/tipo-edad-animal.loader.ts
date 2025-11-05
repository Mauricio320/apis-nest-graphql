import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { TipoEdadAnimalLoaderService } from './tipo-edad-animal.service';
import { TipoEdadAnimalEntity } from 'src/modules/tipo-edad-animal/entities/tipo-edad-animal.entity';

@Injectable({ scope: Scope.REQUEST })
export class TipoEdadAnimalLoader {
  constructor(
    private readonly tipoEdadAnimalService: TipoEdadAnimalLoaderService,
  ) {}

  public readonly loader = new DataLoader<number, TipoEdadAnimalEntity>(
    async (tipoEdadAnimalIds: number[]) => {
      const tipoEdadAnimales =
        await this.tipoEdadAnimalService.findAllByIds(tipoEdadAnimalIds);
      const map = new Map(tipoEdadAnimales.map((e) => [e.id, e]));
      return tipoEdadAnimalIds.map((id) => map.get(id) as TipoEdadAnimalEntity);
    },
  );
}
