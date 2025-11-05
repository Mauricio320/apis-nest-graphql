import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposDocumentoEntity } from './entities/tipos-documento.entity';

@Injectable()
export class TiposDocumentoRepository {
  constructor(
    @InjectRepository(TiposDocumentoEntity)
    private readonly rep: Repository<TiposDocumentoEntity>,
  ) {}
}
