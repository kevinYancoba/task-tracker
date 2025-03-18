import { ApiTags } from '@nestjs/swagger';
import { User } from './dto/user.interface';
import { UserService } from './user.service';

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';

@Controller('/user')
@ApiTags("Users")
export class UserController {
  constructor(private userService: UserService) {}

  @Get('/:id')
  GetUser(@Param('id') id: number) {
    return this.userService.GetUser(id);
  }

  @Get()
  GetUsers() {
    return this.userService.GetUsers();
  }

  @Post()
  CreateUser(@Body() user: User) {
    return this.userService.CreateUser(user);
  }

  @Put('/:id')
  UpdateUser(@Body() user: User, @Param('id') id: number) {
    return this.userService.UpdateUser(id, user);
  }

  @Delete('/:id')
  DeletUser(@Param('id') id: number) {
    return this.userService.DeleteUser(id);
  }
}
