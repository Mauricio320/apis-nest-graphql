import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { EstadoAnimalLoaderService } from './estado-animal.service';
import { EstadoAnimalEntity } from 'src/modules/estado-animal/entities/estado-animal.entity';

@Injectable({ scope: Scope.REQUEST })
export class EstadoAnimalLoader {
  constructor(
    private readonly estadoAnimalService: EstadoAnimalLoaderService,
  ) {}

  public readonly loader = new DataLoader<number, EstadoAnimalEntity>(
    async (estadoAnimalIds: number[]) => {
      const estadoAnimales =
        await this.estadoAnimalService.findAllByIds(estadoAnimalIds);
      const map = new Map(estadoAnimales.map((e) => [e.id, e]));
      return estadoAnimalIds.map((id) => map.get(id) as EstadoAnimalEntity);
    },
  );
}
