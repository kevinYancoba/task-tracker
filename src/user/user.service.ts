import { Task } from './../../node_modules/.prisma/client/index.d';
import { IsNumber } from 'class-validator';
import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './dto/user.interface';
import { PrismaService } from 'src/prisma.service';
import { TaskDto } from 'src/task/dto/task.dto';

@Injectable()
export class UserService {
  constructor(private prismaService: PrismaService) {}

  async GetUsers() {
    return await this.prismaService.user.findMany({
      include: {
        tasks: true,
      }
    });
  }

  async GetUser(id: number) {
    let user: User = await this.prismaService.user.findUnique({
      where: {
        id: id,
      },
      include: {
        tasks: true, // Esto incluirá las tareas asociadas al usuario
      }
    });
    if (!user) {
      return new NotFoundException(`user not found ${id}`);
    }
    return user;
  }

  async CreateUser(user: User) {
    return await this.prismaService.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
      },
    });
  }

  async UpdateUser(id: number, user: User) {
    return await this.prismaService.user.update({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
        UpdateAtt: Date.now().toString(),
      },
      where: {
        id: id,
      },
    });
  }

  async DeleteUser(id: number) {
    return await this.prismaService.user.delete({
      where: {
        id: id,
      },
    });
  }
}
