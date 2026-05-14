import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Article } from '../../../database/schemas/article.schema';
import { Gallery } from '../../../database/schemas/article.schema';
import { Announcement } from '../../../database/schemas/article.schema';
import {
  CreateArticleDto,
  UpdateArticleDto,
  PublishArticleDto,
  SearchArticleDto,
  CreateGalleryDto,
  CreateAnnouncementDto,
  ArticleStatus,
} from '../dto/article.dto';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectModel(Article.name) private articleModel: Model<Article>,
    @InjectModel(Gallery.name) private galleryModel: Model<Gallery>,
    @InjectModel(Announcement.name) private announcementModel: Model<Announcement>,
  ) {}

  // Article methods
  async createArticle(createDto: CreateArticleDto, authorId: string): Promise<Article> {
    const newArticle = new this.articleModel({
      ...createDto,
      authorId,
      status: ArticleStatus.DRAFT,
      views: 0,
      likes: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newArticle.save();
  }

  async findAllArticles(searchDto: SearchArticleDto): Promise<{ data: Article[]; total: number }> {
    const { search, tag, status, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = { status: ArticleStatus.PUBLISHED };
    if (status) filters.status = status;
    if (tag) filters.tags = { $in: [tag] };

    if (search) {
      filters.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.articleModel.find(filters).skip(skip).limit(limit).sort({ publishedAt: -1 }),
      this.articleModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOneArticle(id: string): Promise<Article | null> {
    return this.articleModel.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
  }

  async updateArticle(id: string, updateDto: UpdateArticleDto): Promise<Article | null> {
    return this.articleModel.findByIdAndUpdate(id, updateDto, { new: true });
  }

  async publishArticle(id: string, publishDto: PublishArticleDto): Promise<Article | null> {
    return this.articleModel.findByIdAndUpdate(
      id,
      {
        status: ArticleStatus.PUBLISHED,
        publishedAt: publishDto.scheduledFor ? new Date(publishDto.scheduledFor) : new Date(),
      },
      { new: true },
    );
  }

  async likeArticle(id: string): Promise<Article | null> {
    return this.articleModel.findByIdAndUpdate(id, { $inc: { likes: 1 } }, { new: true });
  }

  async removeArticle(id: string): Promise<void> {
    await this.articleModel.findByIdAndDelete(id);
  }

  // Gallery methods
  async createGallery(createDto: CreateGalleryDto, authorId: string): Promise<Gallery> {
    const newGallery = new this.galleryModel({
      ...createDto,
      authorId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newGallery.save();
  }

  async findAllGalleries(page: number = 1, limit: number = 10): Promise<{ data: Gallery[]; total: number }> {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.galleryModel.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.galleryModel.countDocuments(),
    ]);
    return { data, total };
  }

  async findOneGallery(id: string): Promise<Gallery | null> {
    return this.galleryModel.findById(id);
  }

  async updateGallery(id: string, updateDto: Partial<CreateGalleryDto>): Promise<Gallery | null> {
    return this.galleryModel.findByIdAndUpdate(id, updateDto, { new: true });
  }

  async removeGallery(id: string): Promise<void> {
    await this.galleryModel.findByIdAndDelete(id);
  }

  // Announcement methods
  async createAnnouncement(createDto: CreateAnnouncementDto, authorId: string): Promise<Announcement> {
    const newAnnouncement = new this.announcementModel({
      ...createDto,
      authorId,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newAnnouncement.save();
  }

  async findAllAnnouncements(page: number = 1, limit: number = 10): Promise<{ data: Announcement[]; total: number }> {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.announcementModel.find({ isActive: true }).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.announcementModel.countDocuments({ isActive: true }),
    ]);
    return { data, total };
  }

  async findOneAnnouncement(id: string): Promise<Announcement | null> {
    return this.announcementModel.findById(id);
  }

  async updateAnnouncement(id: string, updateDto: Partial<CreateAnnouncementDto>): Promise<Announcement | null> {
    return this.announcementModel.findByIdAndUpdate(id, updateDto, { new: true });
  }

  async deactivateAnnouncement(id: string): Promise<Announcement | null> {
    return this.announcementModel.findByIdAndUpdate(id, { isActive: false }, { new: true });
  }

  async removeAnnouncement(id: string): Promise<void> {
    await this.announcementModel.findByIdAndDelete(id);
  }
}
