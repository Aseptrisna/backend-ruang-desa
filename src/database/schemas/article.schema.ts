import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Article extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  slug: string;

  @Prop({ required: true })
  content: string;

  @Prop()
  excerpt?: string;

  @Prop()
  featuredImage?: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  authorId: Types.ObjectId;

  @Prop({ required: true, enum: ['draft', 'published', 'archived'] })
  status: string;

  @Prop({ type: [String] })
  tags?: string[];

  @Prop({ type: [String] })
  categories?: string[];

  @Prop()
  views?: number;

  @Prop({ type: Date })
  publishedAt?: Date;

  @Prop()
  seoTitle?: string;

  @Prop()
  seoDescription?: string;

  @Prop()
  seoKeywords?: string;
}

@Schema({ timestamps: true })
export class Gallery extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({ type: [String] })
  images: string[];

  @Prop({ type: Types.ObjectId, ref: 'User' })
  uploadedBy: Types.ObjectId;

  @Prop()
  albumName?: string;

  @Prop({ type: Date })
  eventDate?: Date;
}

@Schema({ timestamps: true })
export class Announcement extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  content: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop({ required: true, enum: ['desa', 'rt_rw', 'all'], default: 'all' })
  scope: string;

  @Prop({ required: true, enum: ['active', 'archived'], default: 'active' })
  status: string;

  @Prop({ type: Date })
  publishDate: Date;

  @Prop({ type: Date })
  expiryDate?: Date;

  @Prop()
  priority?: number;

  @Prop()
  views?: number;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
export const GallerySchema = SchemaFactory.createForClass(Gallery);
export const AnnouncementSchema = SchemaFactory.createForClass(Announcement);

ArticleSchema.index({ slug: 1 }, { unique: true });
ArticleSchema.index({ status: 1 });
ArticleSchema.index({ tags: 1 });
ArticleSchema.index({ publishedAt: -1 });

GallerySchema.index({ albumName: 1 });
GallerySchema.index({ eventDate: -1 });

AnnouncementSchema.index({ status: 1 });
AnnouncementSchema.index({ scope: 1 });
AnnouncementSchema.index({ publishDate: -1 });
