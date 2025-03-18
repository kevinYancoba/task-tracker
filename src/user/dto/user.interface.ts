import { Optional } from '@nestjs/common';
import { TaskDto } from './../../task/dto/task.dto';
import { isNotEmpty, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class User{

  @Optional()
  public id? : number;
  @IsString()
  @IsNotEmpty()
  public name : string;
  @IsString()
  @IsNotEmpty()
  public email : string;
  @IsString()
  @IsNotEmpty()
  public password : string;
  public createdAtt : Date;
  public updatedAtt? : Date;
  public TaskDto? : TaskDto[];
}   