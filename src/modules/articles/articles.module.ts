import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Article, ArticleSchema, Gallery, GallerySchema, Announcement, AnnouncementSchema } from '../../database/schemas/article.schema';
import { ArticlesService } from './services/articles.service';
import { ArticlesController } from './controllers/articles.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Article.name, schema: ArticleSchema },
      { name: Gallery.name, schema: GallerySchema },
      { name: Announcement.name, schema: AnnouncementSchema },
    ]),
  ],
  controllers: [ArticlesController],
  providers: [ArticlesService],
  exports: [ArticlesService],
})
export class ArticlesModule {}
