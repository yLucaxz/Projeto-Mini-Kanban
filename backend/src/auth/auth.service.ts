import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { PrismaService } from '../prisma/prisma.service'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // =========================
  // 🔐 REGISTER
  // =========================
  async register(dto: RegisterDto) {
    const { email, password, name } = dto

    const userExists = await this.prisma.user.findUnique({
      where: { email },
    })

    if (userExists) {
      throw new ConflictException('Usuário já existe')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    })

    return {
      id: user.id,
      email: user.email,
    }
  }

  // =========================
  // 🔑 LOGIN
  // =========================
  async login(dto: LoginDto) {
    const { email, password } = dto

    const user = await this.prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas')
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
      throw new UnauthorizedException('Credenciais inválidas')
    }

    const payload = {
      sub: user.id,       // ⚠️ ESSENCIAL
      email: user.email,
    }

    const accessToken = this.jwtService.sign(payload)

    return {
      access_token: accessToken,
    }
  }
}