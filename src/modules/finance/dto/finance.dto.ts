import { IsNotEmpty, IsString, IsNumber, IsEnum, IsOptional, IsArray } from 'class-validator';

export enum FinanceCategory {
  PENDAPATAN_ASLI = 'pendapatan_asli',
  DANA_TRANSFER = 'dana_transfer',
  PENGELUARAN = 'pengeluaran',
  CADANGAN = 'cadangan',
}

export enum FinanceStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  EXECUTED = 'executed',
}

export class CreateFinanceRecordDto {
  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsEnum(FinanceCategory)
  category: FinanceCategory;

  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @IsOptional()
  @IsString()
  reference?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateFinanceRecordDto {
  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  amount?: number;

  @IsOptional()
  @IsEnum(FinanceStatus)
  status?: FinanceStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class SearchFinanceDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(FinanceCategory)
  category?: FinanceCategory;

  @IsOptional()
  @IsNumber()
  year?: number;

  @IsOptional()
  @IsNumber()
  month?: number;

  @IsOptional()
  page: number = 1;

  @IsOptional()
  limit: number = 10;
}
