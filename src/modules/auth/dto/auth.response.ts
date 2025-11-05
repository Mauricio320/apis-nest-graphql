import { Field, ObjectType } from '@nestjs/graphql';
import { UsuariosEntity } from 'src/modules/usuarios/entities/usuarios.entity';

@ObjectType()
export class AuthResponse {
  @Field()
  access_token: string;

  @Field()
  usuario: UsuariosEntity;
}
