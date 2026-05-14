import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Complaint extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true, enum: ['infrastruktur', 'layanan', 'keuangan', 'keamanan', 'lainnya'] })
  category: string;

  @Prop({ required: true, enum: ['rendah', 'sedang', 'tinggi', 'urgent'] })
  priority: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  reportedBy: Types.ObjectId;

  @Prop({ required: true })
  location?: string;

  @Prop({ type: [String] })
  attachments?: string[];

  @Prop({ required: true, enum: ['baru', 'sedang_diproses', 'selesai', 'ditolak'] })
  status: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  assignedTo?: Types.ObjectId;

  @Prop({ type: Date })
  targetResolutionDate?: Date;

  @Prop({ type: Date })
  resolvedAt?: Date;

  @Prop()
  resolutionNotes?: string;

  @Prop({ type: [{ user: Types.ObjectId, comment: String, createdAt: Date }] })
  comments?: Array<{ user: Types.ObjectId; comment: string; createdAt: Date }>;
}

export const ComplaintSchema = SchemaFactory.createForClass(Complaint);
ComplaintSchema.index({ reportedBy: 1 });
ComplaintSchema.index({ status: 1 });
ComplaintSchema.index({ category: 1 });
ComplaintSchema.index({ priority: 1 });
ComplaintSchema.index({ createdAt: -1 });
