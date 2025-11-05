import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { AuthResponse } from './dto/auth.response';
import { LoginInput } from './dto/login.input';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from 'src/common/guards/gql-auth.guard';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthResponse)
  login(@Args('args') args: LoginInput) {
    return this.authService.validateUser(args);
  }

  @Query(() => AuthResponse)
  @UseGuards(GqlAuthGuard)
  s() {
    return {
      access_token: '',
    };
  }
}
