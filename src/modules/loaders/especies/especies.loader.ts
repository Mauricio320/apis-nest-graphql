import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { EspecieLoaderService } from './especies.service';
import { EspeciesEntity } from 'src/modules/especies/entities/especies.entity';

@Injectable({ scope: Scope.REQUEST })
export class EspecieLoader {
  constructor(private readonly especiesService: EspecieLoaderService) {}

  public readonly loader = new DataLoader<number, EspeciesEntity>(
    async (especieIds: number[]) => {
      const especies = await this.especiesService.findAllByIds(especieIds);
      const map = new Map(especies.map((e) => [e.id, e]));
      return especieIds.map((id) => map.get(id) as EspeciesEntity);
    },
  );
}
