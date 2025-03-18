import { response } from 'express';
import { TaskDto } from './dto/task.dto';
import { TaskService } from './task.service';
import { AuthGuard } from './auth/auth.guard';
import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Res, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller('task')
@ApiTags("Tasks")
export class TaskController {
  constructor(public taskService: TaskService) {}

  @Get()
  @ApiOperation({summary : "get all tasks"})
  @ApiResponse({status : 200, description : " get all tasks ok"})
  async GetTasks() {
    let taskList: TaskDto[] = await this.taskService.GetTasks();
    return taskList;
  }

  @Get('/:id')
  @ApiOperation({summary : "get task by id"})
  @HttpCode(404)
  async GetTask(@Param('id') id : number){
    console.log(typeof id)
    let task = await this.taskService.GetTask(id);
    return task
  }

  @Post()
  @UseGuards(AuthGuard) 
  async CreateTask(@Body() user: TaskDto) {
    return await this.taskService.CreatTask(user);
  }

  @Put("/:id")
  async UpdateTask(@Param("id") id : number, @Body()task : TaskDto){
    return await this.taskService.UpdateTask(task, id);
  }

  @Delete("/:id")
  async DeleteTask(@Param("id") id : number){
    return await this.taskService.DeleteTask(id);
  }

}
