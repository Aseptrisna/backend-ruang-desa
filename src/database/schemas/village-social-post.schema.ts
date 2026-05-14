import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class VillageSocialPost extends Document {
  @Prop({ required: true })
  content: string;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  authorId: Types.ObjectId;

  @Prop({ type: [String] })
  images?: string[];

  @Prop()
  video?: string;

  @Prop({ type: [String] })
  hashtags?: string[];

  @Prop()
  mentions?: Types.ObjectId[];

  @Prop()
  likes: number;

  @Prop()
  comments: number;

  @Prop()
  shares: number;

  @Prop({ type: [Types.ObjectId], ref: 'User' })
  likedBy?: Types.ObjectId[];

  @Prop({ type: Boolean, default: false })
  isPinned: boolean;

  @Prop({ type: Boolean, default: false })
  isArchived: boolean;

  @Prop()
  location?: string;

  @Prop()
  visibility?: string;

  @Prop({ type: [{ user: Types.ObjectId, comment: String, createdAt: Date, likes: Number }] })
  commentData?: Array<{
    user: Types.ObjectId;
    comment: string;
    createdAt: Date;
    likes: number;
  }>;
}

export const VillageSocialPostSchema = SchemaFactory.createForClass(VillageSocialPost);
VillageSocialPostSchema.index({ authorId: 1 });
VillageSocialPostSchema.index({ hashtags: 1 });
VillageSocialPostSchema.index({ likes: -1 });
VillageSocialPostSchema.index({ createdAt: -1 });
