import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Letter extends Document {
  @Prop({ required: true, unique: true })
  letterNumber: string;

  @Prop({ required: true, enum: ['domisili', 'usaha', 'tidak_mampu', 'kelahiran', 'kematian', 'nikah', 'pindah', 'keterangan_umum'] })
  letterType: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'Citizen' })
  citizenId: Types.ObjectId;

  @Prop({ required: true })
  purpose: string;

  @Prop()
  additionalInfo?: string;

  @Prop({ required: true, enum: ['draft', 'pending', 'approved', 'rejected', 'issued', 'archived'] })
  status: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  requestedBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  approvedBy?: Types.ObjectId;

  @Prop({ type: Date })
  approvedAt?: Date;

  @Prop()
  rejectionReason?: string;

  @Prop({ type: Date })
  issuedAt?: Date;

  @Prop()
  digitalSignature?: string;

  @Prop()
  qrCode?: string;

  @Prop()
  verificationToken?: string;

  @Prop({ type: Date })
  verificationTokenExpiry?: Date;

  @Prop({ type: Date })
  expiryDate?: Date;

  @Prop()
  notes?: string;
}

export const LetterSchema = SchemaFactory.createForClass(Letter);
LetterSchema.index({ letterNumber: 1 });
LetterSchema.index({ citizenId: 1 });
LetterSchema.index({ status: 1 });
LetterSchema.index({ createdAt: -1 });
