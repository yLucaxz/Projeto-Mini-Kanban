import {
  Body,
  Controller,
  Post,
  BadRequestException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    const { email, password, name } = dto;

    if (!email || !password || !name) {
      throw new BadRequestException(
        'Email, password e name são obrigatórios',
      );
    }

    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    const { email, password } = dto;

    if (!email || !password) {
      throw new BadRequestException('Email e password são obrigatórios');
    }

    return this.authService.login(dto);
  }
}
