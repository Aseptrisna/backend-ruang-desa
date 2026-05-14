import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Citizen extends Document {
  @Prop({ required: true, unique: true })
  nik: string;

  @Prop({ required: true })
  fullName: string;

  @Prop({ required: true })
  birthPlace: string;

  @Prop({ required: true })
  birthDate: Date;

  @Prop({ required: true, enum: ['L', 'P'] })
  gender: string;

  @Prop({ required: true })
  religion: string;

  @Prop()
  education?: string;

  @Prop()
  occupation?: string;

  @Prop({ required: true, enum: ['belum kawin', 'kawin', 'cerai hidup', 'cerai mati'] })
  maritalStatus: string;

  @Prop({ required: true })
  address: string;

  @Prop({ required: true })
  rtNumber: string;

  @Prop({ required: true })
  rwNumber: string;

  @Prop()
  hamlet?: string;

  @Prop({ required: true, enum: ['aktif', 'pindah', 'meninggal'] })
  status: string;

  @Prop()
  profilePhoto?: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  userId?: Types.ObjectId;

  @Prop()
  notes?: string;
}

export const CitizenSchema = SchemaFactory.createForClass(Citizen);
CitizenSchema.index({ nik: 1 });
CitizenSchema.index({ fullName: 'text' });
