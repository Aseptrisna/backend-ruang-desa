import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VillageSocialPost, VillageSocialPostSchema } from '../../database/schemas/village-social-post.schema';
import { SocialService } from './services/social.service';
import { SocialController } from './controllers/social.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: VillageSocialPost.name, schema: VillageSocialPostSchema }])],
  controllers: [SocialController],
  providers: [SocialService],
  exports: [SocialService],
})
export class SocialModule {}
