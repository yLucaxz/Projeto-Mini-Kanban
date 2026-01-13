import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  })

  // 🔐 Validação global (OBRIGATÓRIO)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // remove campos extras
      forbidNonWhitelisted: true // bloqueia campos não permitidos
    }),
  )

  await app.listen(3333)
}
bootstrap()

