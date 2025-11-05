import { Field, InputType, Int } from '@nestjs/graphql';
import { IsBoolean, IsNumber, IsOptional } from 'class-validator';

@InputType()
export class FilterAnimalInput {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  sexo_id?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  especie_id?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  municipio_id?: number;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  es_perdido?: boolean;
}
