import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  productName: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'Business' })
  businessId: Types.ObjectId;

  @Prop()
  description?: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  discount?: number;

  @Prop({ required: true })
  stock: number;

  @Prop()
  unit?: string;

  @Prop({ type: [String] })
  images?: string[];

  @Prop()
  video?: string;

  @Prop({ required: true, enum: ['aktif', 'nonaktif', 'sold_out'], default: 'aktif' })
  status: string;

  @Prop({ type: Boolean, default: false })
  isFeatured: boolean;

  @Prop({ type: Boolean, default: false })
  allowPreorder: boolean;

  @Prop()
  preorderDeadline?: Date;

  @Prop()
  rating?: number;

  @Prop()
  reviewCount?: number;

  @Prop()
  salesCount?: number;

  @Prop()
  tags?: string[];

  @Prop()
  sku?: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ productName: 'text' });
ProductSchema.index({ businessId: 1 });
ProductSchema.index({ status: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ rating: -1 });
ProductSchema.index({ createdAt: -1 });
