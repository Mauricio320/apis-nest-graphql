import DataLoader from 'dataloader';

import { Injectable, Scope } from '@nestjs/common';
import { AnimalAlbergueLoaderService } from './animal-albergue.service';
import { AnimalAlbergueEntity } from 'src/modules/animal-albergue/entities/animal-albergue.entity';

@Injectable({ scope: Scope.REQUEST })
export class AnimalAlbergueLoader {
  constructor(
    private readonly animalAlbergueService: AnimalAlbergueLoaderService,
  ) {}

  public readonly loader = new DataLoader<number, AnimalAlbergueEntity>(
    async (animalIds: number[]) => {
      const animalAlbergues =
        await this.animalAlbergueService.findAllByAnimalIds(animalIds);
      const map = new Map(animalAlbergues.map((a) => [a.id, a]));
      return animalIds.map((id) => map.get(id) as AnimalAlbergueEntity);
    },
  );
}
