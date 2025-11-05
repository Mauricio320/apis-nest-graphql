import { Field, ID, ObjectType } from '@nestjs/graphql';
import { UsuariosEntity } from 'src/modules/usuarios/entities/usuarios.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity({ name: 'auth' })
export class AuthEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => Number)
  @Column({ type: 'int' })
  usuarioId: number;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Field()
  @Column({ type: 'varchar', length: 255 })
  email: string;

  @Field(() => Date)
  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @Field(() => Date)
  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @Field(() => UsuariosEntity)
  @OneToOne(() => UsuariosEntity, (usuario) => usuario.auth)
  @JoinColumn({ name: 'usuarioId' })
  usuario: UsuariosEntity;
}
