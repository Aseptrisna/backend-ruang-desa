import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class CitizenBill extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'Citizen' })
  citizenId: Types.ObjectId;

  @Prop({ required: true })
  billNumber: string;

  @Prop({ required: true, enum: ['keamanan', 'kebersihan', 'sosial', 'pembangunan', 'rt_rw', 'kegiatan'] })
  feeType: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  dueDate: Date;

  @Prop({ required: true, enum: ['belum_bayar', 'sebagian', 'lunas'] })
  paymentStatus: string;

  @Prop({ type: Date })
  paidDate?: Date;

  @Prop()
  paidAmount?: number;

  @Prop()
  notes?: string;

  @Prop()
  month: number;

  @Prop()
  year: number;

  @Prop()
  lateFee?: number;

  @Prop({ default: 1.5 })
  lateFeePercentage?: number;

  @Prop({ type: [{ date: Date, amount: Number, method: String }] })
  paymentHistory?: Array<{ date: Date; amount: number; method: string }>;
}

export const CitizenBillSchema = SchemaFactory.createForClass(CitizenBill);
CitizenBillSchema.index({ citizenId: 1 });
CitizenBillSchema.index({ paymentStatus: 1 });
CitizenBillSchema.index({ dueDate: 1 });
CitizenBillSchema.index({ year: 1, month: 1 });
CitizenBillSchema.index({ createdAt: -1 });
