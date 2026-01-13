import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PaginationDto } from './dto/pagination.dto';

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(
    @GetUser() user: { id: number },
    @Body() dto: CreateTaskDto,
  ) {
    return this.tasksService.create(user.id, dto);
  }

  @Get()
  findAll(
    @GetUser() user: { id: number },
    @Query() pagination: PaginationDto,
  ) {
    return this.tasksService.findAll(user.id, pagination);
  }

 @Patch(':id')
update(
  @GetUser() user: { id: number },
  @Param('id', ParseIntPipe) id: number, // ✅ number
  @Body() dto: UpdateTaskDto,
) {
  return this.tasksService.update(user.id, id, dto);
}

  @Delete(':id')
  remove(
    @GetUser() user: { id: number },
    @Param('id', ParseIntPipe) id: number, // 👈 AQUI
  ) {
    return this.tasksService.remove(user.id, id);
  }
}
