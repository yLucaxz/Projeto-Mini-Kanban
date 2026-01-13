import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateTaskDto } from './dto/create-task.dto'
import { UpdateTaskDto } from './dto/update-task.dto'
import { PaginationDto } from './dto/pagination.dto'

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        status: dto.status ?? 'TODO',
        userId, // number
      },
    })
  }

  async findAll(userId: number, pagination: PaginationDto) {
    const { page = 1, limit = 10 } = pagination

    return this.prisma.task.findMany({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
    })
  }

  // ✅ taskId STRING (UUID)
  async update(
    userId: number,
    taskId: string,
    dto: UpdateTaskDto,
  ) {
    const task = await this.prisma.task.findFirst({
      where: {
        id: taskId,
        userId,
      },
    })

    if (!task) {
      throw new NotFoundException('Task não encontrada')
    }

    return this.prisma.task.update({
      where: { id: taskId },
      data: dto,
    })
  }

  // ✅ taskId STRING (UUID)
  async remove(userId: number, taskId: string) {
    const task = await this.prisma.task.findFirst({
      where: {
        id: taskId,
        userId,
      },
    })

    if (!task) {
      throw new NotFoundException('Task não encontrada')
    }

    return this.prisma.task.delete({
      where: { id: taskId },
    })
  }
}
