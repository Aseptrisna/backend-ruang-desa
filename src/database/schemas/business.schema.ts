import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Business extends Document {
  @Prop({ required: true })
  businessName: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'Citizen' })
  ownerId: Types.ObjectId;

  @Prop({ required: true, enum: ['pertanian', 'perkebunan', 'peternakan', 'perikanan', 'kerajinan', 'kuliner', 'fashion', 'jasa', 'wisata', 'industri_rumahan'] })
  category: string;

  @Prop()
  description?: string;

  @Prop()
  logo?: string;

  @Prop()
  banner?: string;

  @Prop()
  location?: string;

  @Prop()
  googleMapsUrl?: string;

  @Prop()
  whatsapp?: string;

  @Prop()
  email?: string;

  @Prop()
  website?: string;

  @Prop({ type: { facebook: String, instagram: String, tiktok: String }, _id: false })
  socialMedia?: { facebook?: string; instagram?: string; tiktok?: string };

  @Prop()
  operationalHours?: string;

  @Prop({ required: true, enum: ['pending', 'verified', 'rejected'], default: 'pending' })
  verificationStatus: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  verifiedBy?: Types.ObjectId;

  @Prop({ type: Date })
  verifiedAt?: Date;

  @Prop()
  followers: number;

  @Prop()
  rating?: number;

  @Prop()
  reviewCount?: number;

  @Prop({ type: Boolean, default: true })
  isActive: boolean;
}

export const BusinessSchema = SchemaFactory.createForClass(Business);
BusinessSchema.index({ businessName: 'text' });
BusinessSchema.index({ ownerId: 1 });
BusinessSchema.index({ category: 1 });
BusinessSchema.index({ verificationStatus: 1 });
BusinessSchema.index({ createdAt: -1 });
