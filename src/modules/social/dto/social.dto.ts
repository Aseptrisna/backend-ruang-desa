import { IsNotEmpty, IsString, IsOptional, IsArray } from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty()
  @IsString()
  content: string;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsOptional()
  @IsArray()
  hashtags?: string[];

  @IsOptional()
  @IsString()
  taggedUsers?: string;
}

export class UpdatePostDto {
  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsOptional()
  @IsArray()
  hashtags?: string[];
}

export class CommentPostDto {
  @IsNotEmpty()
  @IsString()
  text: string;
}

export class SearchPostDto {
  @IsOptional()
  @IsString()
  hashtag?: string;

  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  page: number = 1;

  @IsOptional()
  limit: number = 10;
}
