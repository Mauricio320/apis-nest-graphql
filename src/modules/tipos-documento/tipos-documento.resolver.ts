import { Resolver } from '@nestjs/graphql';
import { TiposDocumentoService } from './tipos-documento.service';

@Resolver()
export class TiposDocumentoResolver {
  constructor(private readonly tiposDocumentoService: TiposDocumentoService) {}
}
