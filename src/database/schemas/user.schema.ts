import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN_DESA = 'admin_desa',
  KEPALA_DESA = 'kepala_desa',
  STAFF_DESA = 'staff_desa',
  RT_RW = 'rt_rw',
  WARGA = 'warga',
  PELAKU_UMKM = 'pelaku_umkm',
  PEMBELI = 'pembeli',
  INVESTOR_DESA = 'investor_desa',
}

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  fullName: string;

  @Prop({ type: String, enum: UserRole, default: UserRole.WARGA })
  role: UserRole;

  @Prop({ type: String })
  phoneNumber?: string;

  @Prop({ type: String })
  profilePicture?: string;

  @Prop({ type: String })
  address?: string;

  @Prop({ type: Boolean, default: false })
  isEmailVerified: boolean;

  @Prop({ type: Date })
  emailVerifiedAt?: Date;

  @Prop({ type: Boolean, default: false })
  isActive: boolean;

  @Prop({ type: Date })
  lastLoginAt?: Date;

  @Prop({ type: String })
  refreshToken?: string;

  @Prop({ type: Date })
  refreshTokenExpiresAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
