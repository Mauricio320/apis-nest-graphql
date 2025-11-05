import { Query, Resolver } from '@nestjs/graphql';
import { EspeciesResponse } from './dto/especies.response';
import { EspeciesService } from './especies.service';

@Resolver()
export class EspeciesResolver {
  constructor(private readonly especiesService: EspeciesService) {}

  @Query(() => [EspeciesResponse])
  async especies() {
    return this.especiesService.findAll();
  }
}
