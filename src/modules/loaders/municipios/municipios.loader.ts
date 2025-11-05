import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { MunicipioLoaderService } from './municipios.service';
import { MunicipiosEntity } from 'src/modules/municipios/entities/municipios.entity';

@Injectable({ scope: Scope.REQUEST })
export class MunicipioLoader {
  constructor(private readonly municipioService: MunicipioLoaderService) {}

  public readonly loader = new DataLoader<number, MunicipiosEntity>(
    async (municipioIds: number[]) => {
      const municipios = await this.municipioService.findAllByIds(municipioIds);
      const map = new Map(municipios.map((e) => [e.id, e]));
      return municipioIds.map((id) => map.get(id) as MunicipiosEntity);
    },
  );
}
