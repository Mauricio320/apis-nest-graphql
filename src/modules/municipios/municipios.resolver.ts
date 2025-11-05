import { Query, Resolver } from '@nestjs/graphql';
import { MunicipiosResponse } from './dto/municipios.response';
import { MunicipiosService } from './municipios.service';

@Resolver()
export class MunicipiosResolver {
  constructor(private readonly municipiosService: MunicipiosService) {}

  @Query(() => [MunicipiosResponse])
  async municipios() {
    return this.municipiosService.findAll();
  }
}
