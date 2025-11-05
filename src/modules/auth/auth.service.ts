import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthRepository } from './auth.repository';
import { LoginInput } from './dto/login.input';
import { AuthResponse } from './dto/auth.response';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private jwtService: JwtService,
  ) {}

  async validateUser(params: LoginInput): Promise<AuthResponse> {
    const auth = await this.authRepository.getUserAuth(params.email);

    if (!auth) {
      throw new UnauthorizedException('Usuario o contraseñas incorrectos');
    }

    const payload = { usuarioId: auth.usuario?.id, authId: auth.id };
    return {
      access_token: await this.jwtService.signAsync(payload),
      usuario: auth.usuario,
    };
  }
}
