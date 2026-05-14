import { IsString, IsNotEmpty, IsEnum, IsOptional, IsDateString, IsArray } from 'class-validator';

export enum LetterCategory {
  SURAT_PENGANTAR = 'surat_pengantar',
  SURAT_KETERANGAN = 'surat_keterangan',
  SURAT_IZIN = 'surat_izin',
  SURAT_REKOMENDASI = 'surat_rekomendasi',
  SURAT_KEMATIAN = 'surat_kematian',
  SURAT_KELAHIRAN = 'surat_kelahiran',
}

export enum LetterStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  ISSUED = 'issued',
  REJECTED = 'rejected',
  ARCHIVED = 'archived',
}

export class CreateLetterDto {
  @IsNotEmpty()
  @IsString()
  citizenId: string;

  @IsNotEmpty()
  @IsEnum(LetterCategory)
  category: LetterCategory;

  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  attachments?: string[];
}

export class UpdateLetterDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(LetterStatus)
  status?: LetterStatus;
}

export class ApproveLetterDto {
  @IsNotEmpty()
  @IsString()
  approverNotes?: string;
}

export class SearchLetterDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(LetterStatus)
  status?: LetterStatus;

  @IsOptional()
  @IsEnum(LetterCategory)
  category?: LetterCategory;

  @IsOptional()
  page: number = 1;

  @IsOptional()
  limit: number = 10;
}
