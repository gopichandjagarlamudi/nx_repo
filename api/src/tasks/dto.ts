import { IsEnum, IsInt, IsOptional, IsString, MinLength } from 'class-validator';
import { TaskStatus } from './task.entity';

export class CreateTaskDto {
  @IsString() @MinLength(2) title: string;
  @IsString() @IsOptional() description?: string;
  @IsInt() @IsOptional() assigneeId?: number;
  @IsEnum(['OPEN','IN_PROGRESS','DONE'] as any) @IsOptional() status?: TaskStatus;
}

export class UpdateTaskDto {
  @IsString() @IsOptional() title?: string;
  @IsString() @IsOptional() description?: string;
  @IsEnum(['OPEN','IN_PROGRESS','DONE'] as any) @IsOptional() status?: TaskStatus;
  @IsInt() @IsOptional() assigneeId?: number;
}
