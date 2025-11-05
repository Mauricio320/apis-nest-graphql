import { Resolver } from '@nestjs/graphql';
import { AlberguesService } from './albergues.service';

@Resolver()
export class AlberguesResolver {
  constructor(private readonly alberguesService: AlberguesService) {}
}
