import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { AlberguesLoaderService } from './albergues.service';
import { AlberguesEntity } from 'src/modules/albergues/entities/albergues.entity';

@Injectable({ scope: Scope.REQUEST })
export class AlberguesLoader {
  constructor(private readonly alberguesService: AlberguesLoaderService) {}

  public readonly loader = new DataLoader<number, AlberguesEntity>(
    async (alberguesIds: number[]) => {
      const albergues = await this.alberguesService.findAllByIds(alberguesIds);
      const map = new Map(albergues.map((a) => [a.id, a]));
      return alberguesIds.map((id) => map.get(id) as AlberguesEntity);
    },
  );
}
