import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { VillageSocialPost } from '../../../database/schemas/village-social-post.schema';
import { CreatePostDto, UpdatePostDto, CommentPostDto, SearchPostDto } from '../dto/social.dto';

@Injectable()
export class SocialService {
  constructor(@InjectModel(VillageSocialPost.name) private postModel: Model<VillageSocialPost>) {}

  async createPost(createDto: CreatePostDto, userId: string): Promise<VillageSocialPost> {
    const newPost = new this.postModel({
      ...createDto,
      authorId: userId,
      likes: 0,
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newPost.save();
  }

  async findAllPosts(searchDto: SearchPostDto): Promise<{ data: VillageSocialPost[]; total: number }> {
    const { hashtag, userId, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (hashtag) filters.hashtags = { $in: [hashtag] };
    if (userId) filters.authorId = userId;

    const [data, total] = await Promise.all([
      this.postModel.find(filters).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.postModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOnePost(id: string): Promise<VillageSocialPost | null> {
    return this.postModel.findById(id);
  }

  async updatePost(id: string, updateDto: UpdatePostDto): Promise<VillageSocialPost | null> {
    return this.postModel.findByIdAndUpdate(id, updateDto, { new: true });
  }

  async likePost(id: string): Promise<VillageSocialPost | null> {
    return this.postModel.findByIdAndUpdate(id, { $inc: { likes: 1 } }, { new: true });
  }

  async unlikePost(id: string): Promise<VillageSocialPost | null> {
    return this.postModel.findByIdAndUpdate(id, { $inc: { likes: -1 } }, { new: true });
  }

  async addComment(id: string, userId: string, commentDto: CommentPostDto): Promise<VillageSocialPost | null> {
    return this.postModel.findByIdAndUpdate(
      id,
      {
        $push: {
          comments: {
            userId,
            text: commentDto.text,
            createdAt: new Date(),
          },
        },
      },
      { new: true },
    );
  }

  async removeComment(postId: string, commentId: string): Promise<VillageSocialPost | null> {
    return this.postModel.findByIdAndUpdate(
      postId,
      { $pull: { comments: { _id: commentId } } },
      { new: true },
    );
  }

  async removePost(id: string): Promise<void> {
    await this.postModel.findByIdAndDelete(id);
  }

  async getPopularPosts(limit: number = 10): Promise<VillageSocialPost[]> {
    return this.postModel.find().sort({ likes: -1 }).limit(limit);
  }

  async searchByHashtag(hashtag: string, page: number = 1, limit: number = 10): Promise<{ data: VillageSocialPost[]; total: number }> {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.postModel.find({ hashtags: { $in: [hashtag] } }).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.postModel.countDocuments({ hashtags: { $in: [hashtag] } }),
    ]);
    return { data, total };
  }
}
