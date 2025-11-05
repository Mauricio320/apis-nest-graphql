import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthEntity } from './entities/auth.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthRepository {
  constructor(
    @InjectRepository(AuthEntity)
    private readonly repo: Repository<AuthEntity>,
  ) {}

  getUserAuth(email: string) {
    return this.repo
      .createQueryBuilder('auth')
      .innerJoinAndSelect('auth.usuario', 'usuario')
      .where('auth.email = :email', { email })
      .select(['auth.id', 'usuario.id'])
      .getOne();
  }
}
