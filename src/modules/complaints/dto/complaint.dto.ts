import { IsString, IsNotEmpty, IsEnum, IsOptional, IsArray } from 'class-validator';

export enum ComplaintCategory {
  INFRASTRUKTUR = 'infrastruktur',
  LAYANAN_PUBLIK = 'layanan_publik',
  KEAMANAN = 'keamanan',
  KEBERSIHAN = 'kebersihan',
  KESEHATAN = 'kesehatan',
  PENDIDIKAN = 'pendidikan',
  LINGKUNGAN = 'lingkungan',
  ADMINISTRASI = 'administrasi',
  LAINNYA = 'lainnya',
}

export enum ComplaintPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export enum ComplaintStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
  REJECTED = 'rejected',
}

export class CreateComplaintDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsEnum(ComplaintCategory)
  category: ComplaintCategory;

  @IsOptional()
  @IsEnum(ComplaintPriority)
  priority?: ComplaintPriority = ComplaintPriority.MEDIUM;

  @IsOptional()
  @IsArray()
  attachments?: string[];

  @IsOptional()
  @IsString()
  location?: string;
}

export class UpdateComplaintDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(ComplaintStatus)
  status?: ComplaintStatus;

  @IsOptional()
  @IsEnum(ComplaintPriority)
  priority?: ComplaintPriority;
}

export class AssignComplaintDto {
  @IsNotEmpty()
  @IsString()
  staffId: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class RespondToComplaintDto {
  @IsNotEmpty()
  @IsString()
  response: string;

  @IsOptional()
  @IsString()
  resolution?: string;
}

export class SearchComplaintDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(ComplaintStatus)
  status?: ComplaintStatus;

  @IsOptional()
  @IsEnum(ComplaintCategory)
  category?: ComplaintCategory;

  @IsOptional()
  @IsEnum(ComplaintPriority)
  priority?: ComplaintPriority;

  @IsOptional()
  page: number = 1;

  @IsOptional()
  limit: number = 10;
}
