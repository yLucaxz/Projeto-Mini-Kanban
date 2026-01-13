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
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // 🔐 REGISTER
  async register(dto: RegisterDto) {
    const { email, password } = dto

    const userExists = await this.prisma.user.findUnique({
      where: { email },
    })

    if (userExists) {
      throw new ConflictException('User already exists')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    })

    return {
      id: user.id,
      email: user.email,
    }
  }

  // 🔑 LOGIN
  async login(dto: LoginDto) {
    const { email, password } = dto

    const user = await this.prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      throw new UnauthorizedException('Invalid credentials')
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid credentials')
    }

    const payload = {
      sub: user.id,
      email: user.email,
    }

    const accessToken = this.jwtService.sign(payload)

    return {
      access_token: accessToken,
    }
  }
}
