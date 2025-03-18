import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";


export class TaskDto{

  @IsOptional()
  public id? : number;

  @IsNotEmpty()
  @IsString()
  public description : string;

  @IsNotEmpty()
  @IsString()
  public status? : string;

  @IsOptional()
  @IsNotEmpty()
  public createdAtt : Date;
  public updatedAtt? : Date;
  @IsNumber()
  @IsOptional()
  public userId? : number;

}