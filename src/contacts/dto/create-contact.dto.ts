import { IsEmail, IsInt, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateContactDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  nick_name?: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsObject()
  @IsOptional()
  platforms?: Record<string, any>;

  @IsInt()
  @IsNotEmpty()
  created_by: number;

  @IsInt()
  @IsNotEmpty()
  workspace_id: number;
}
