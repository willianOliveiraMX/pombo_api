import { IsInt, IsNotEmpty, IsObject, IsString } from 'class-validator';

export class CreatePlatformDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsObject()
  meta_info: Record<string, any>;

  @IsInt()
  @IsNotEmpty()
  created_by: number;

  @IsInt()
  @IsNotEmpty()
  workspace_id: number;
}
