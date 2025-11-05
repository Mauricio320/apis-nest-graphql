import { Injectable } from '@nestjs/common';
import { TiposDocumentoRepository } from './tipos-documento.repository';

@Injectable()
export class TiposDocumentoService {
  constructor(
    private readonly tiposDocumentoRepository: TiposDocumentoRepository,
  ) {}
}
