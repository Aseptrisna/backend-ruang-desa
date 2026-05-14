import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class VillageFinance extends Document {
  @Prop({ required: true })
  year: number;

  @Prop({ required: true, enum: ['pendapatan', 'pengeluaran', 'transfer'] })
  type: string;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true })
  amount: number;

  @Prop()
  description?: string;

  @Prop({ required: true, enum: ['terencana', 'realisasi'] })
  status: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  approvedBy?: Types.ObjectId;

  @Prop({ type: Date })
  approvedAt?: Date;

  @Prop()
  notes?: string;

  @Prop({ type: Date })
  transactionDate: Date;

  @Prop()
  referenceNumber?: string;
}

export const VillageFinanceSchema = SchemaFactory.createForClass(VillageFinance);
VillageFinanceSchema.index({ year: 1 });
VillageFinanceSchema.index({ type: 1 });
VillageFinanceSchema.index({ category: 1 });
VillageFinanceSchema.index({ transactionDate: -1 });
VillageFinanceSchema.index({ createdAt: -1 });
