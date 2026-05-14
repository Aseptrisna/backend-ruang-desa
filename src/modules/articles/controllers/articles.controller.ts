import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { ArticlesService } from '../services/articles.service';
import {
  CreateArticleDto,
  UpdateArticleDto,
  PublishArticleDto,
  SearchArticleDto,
  CreateGalleryDto,
  CreateAnnouncementDto,
} from '../dto/article.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('articles')
@ApiBearerAuth()
@Controller('articles')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  // Article endpoints
  @Post()
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Create new article' })
  async createArticle(@Body() createDto: CreateArticleDto, @Req() req: any) {
    return this.articlesService.createArticle(createDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'List published articles' })
  async findAllArticles(@Query() searchDto: SearchArticleDto) {
    return this.articlesService.findAllArticles(searchDto);
  }

  @Get('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Get article by ID' })
  async findOneArticle(@Param('id') id: string) {
    return this.articlesService.findOneArticle(id);
  }

  @Patch('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Update article' })
  async updateArticle(@Param('id') id: string, @Body() updateDto: UpdateArticleDto) {
    return this.articlesService.updateArticle(id, updateDto);
  }

  @Post('/:id/publish')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Publish article' })
  async publishArticle(@Param('id') id: string, @Body() publishDto: PublishArticleDto) {
    return this.articlesService.publishArticle(id, publishDto);
  }

  @Post('/:id/like')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Like article' })
  async likeArticle(@Param('id') id: string) {
    return this.articlesService.likeArticle(id);
  }

  @Delete('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Delete article' })
  async removeArticle(@Param('id') id: string) {
    await this.articlesService.removeArticle(id);
    return { message: 'Article deleted successfully' };
  }

  // Gallery endpoints
  @Post('/gallery')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Create gallery' })
  async createGallery(@Body() createDto: CreateGalleryDto, @Req() req: any) {
    return this.articlesService.createGallery(createDto, req.user.id);
  }

  @Get('/gallery')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'List galleries' })
  async findAllGalleries(@Query('page') page: number = 1, @Query('limit') limit: number = 10) {
    return this.articlesService.findAllGalleries(page, limit);
  }

  @Get('/gallery/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Get gallery by ID' })
  async findOneGallery(@Param('id') id: string) {
    return this.articlesService.findOneGallery(id);
  }

  @Patch('/gallery/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Update gallery' })
  async updateGallery(@Param('id') id: string, @Body() updateDto: Partial<CreateGalleryDto>) {
    return this.articlesService.updateGallery(id, updateDto);
  }

  @Delete('/gallery/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Delete gallery' })
  async removeGallery(@Param('id') id: string) {
    await this.articlesService.removeGallery(id);
    return { message: 'Gallery deleted successfully' };
  }

  // Announcement endpoints
  @Post('/announcement')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.KEPALA_DESA)
  @ApiOperation({ summary: 'Create announcement' })
  async createAnnouncement(@Body() createDto: CreateAnnouncementDto, @Req() req: any) {
    return this.articlesService.createAnnouncement(createDto, req.user.id);
  }

  @Get('/announcement')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'List active announcements' })
  async findAllAnnouncements(@Query('page') page: number = 1, @Query('limit') limit: number = 10) {
    return this.articlesService.findAllAnnouncements(page, limit);
  }

  @Get('/announcement/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Get announcement by ID' })
  async findOneAnnouncement(@Param('id') id: string) {
    return this.articlesService.findOneAnnouncement(id);
  }

  @Patch('/announcement/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Update announcement' })
  async updateAnnouncement(@Param('id') id: string, @Body() updateDto: Partial<CreateAnnouncementDto>) {
    return this.articlesService.updateAnnouncement(id, updateDto);
  }

  @Patch('/announcement/:id/deactivate')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Deactivate announcement' })
  async deactivateAnnouncement(@Param('id') id: string) {
    return this.articlesService.deactivateAnnouncement(id);
  }

  @Delete('/announcement/:id')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete announcement' })
  async removeAnnouncement(@Param('id') id: string) {
    await this.articlesService.removeAnnouncement(id);
    return { message: 'Announcement deleted successfully' };
  }
}
