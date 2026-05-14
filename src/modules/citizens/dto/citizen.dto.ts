import { IsString, IsNotEmpty, IsEmail, IsEnum, IsOptional } from 'class-validator';

export class CreateCitizenDto {
  @IsString()
  @IsNotEmpty()
  nik: string;

  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsString()
  birthPlace: string;

  @IsString()
  @IsNotEmpty()
  birthDate: string;

  @IsEnum(['L', 'P'])
  gender: string;

  @IsString()
  religion: string;

  @IsString()
  education?: string;

  @IsString()
  occupation?: string;

  @IsEnum(['belum kawin', 'kawin', 'cerai hidup', 'cerai mati'])
  maritalStatus: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  rtNumber: string;

  @IsString()
  @IsNotEmpty()
  rwNumber: string;

  @IsString()
  hamlet?: string;

  @IsString()
  notes?: string;
}

export class UpdateCitizenDto {
  @IsString()
  fullName?: string;

  @IsString()
  birthPlace?: string;

  @IsString()
  occupation?: string;

  @IsEnum(['belum kawin', 'kawin', 'cerai hidup', 'cerai mati'])
  maritalStatus?: string;

  @IsString()
  address?: string;

  @IsString()
  rtNumber?: string;

  @IsString()
  rwNumber?: string;

  @IsString()
  notes?: string;
}

export class SearchCitizenDto {
  @IsOptional()
  @IsString()
  searchTerm?: string;

  @IsOptional()
  @IsString()
  rtNumber?: string;

  @IsOptional()
  @IsString()
  rwNumber?: string;

  @IsOptional()
  @IsString()
  status?: string;

  page?: number;
  limit?: number;
}
