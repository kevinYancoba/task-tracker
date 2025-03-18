import { PrismaService } from './../prisma.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskDto } from './dto/task.dto';

@Injectable()
export class TaskService {
  constructor(private PrismaService: PrismaService) {}

  async GetTasks() {
    return await this.PrismaService.task.findMany();
  }

  async GetTask(id: number) {
    const task: TaskDto = await this.PrismaService.task.findUnique({
      where: {
        id: id,
      },
    });
    if (!task) {
      return new NotFoundException(`task whith id ${id} not found in array`);
    }
    return task;
  }

  async CreatTask(task: TaskDto) {
    return await this.PrismaService.task.create({
      data: {
        description: task.description,
        status: task.status,
        userId: task.userId,
      },
    });
  }

  async UpdateTask(task: TaskDto, id: number) {
    await this.PrismaService.task.update({
      data: {
        description: task.description,
        status: task.status,
        userId: task.userId,
        updateAtt : new Date()
      },
      where: {
        id: id,
      },
    });
    return task;
  }

  async DeleteTask(id : number){
    await this.PrismaService.task.delete({
      where :{
        id : id
      }
    });
  }
}
