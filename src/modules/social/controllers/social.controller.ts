import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { SocialService } from '../services/social.service';
import { CreatePostDto, UpdatePostDto, CommentPostDto, SearchPostDto } from '../dto/social.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('social')
@ApiBearerAuth()
@Controller('social')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  @Post()
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Create new post' })
  async createPost(@Body() createDto: CreatePostDto, @Req() req: any) {
    return this.socialService.createPost(createDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'List all posts' })
  async findAllPosts(@Query() searchDto: SearchPostDto) {
    return this.socialService.findAllPosts(searchDto);
  }

  @Get('/popular')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Get popular posts' })
  async getPopularPosts(@Query('limit') limit: number = 10) {
    return this.socialService.getPopularPosts(limit);
  }

  @Get('/hashtag/:hashtag')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Search by hashtag' })
  async searchByHashtag(
    @Param('hashtag') hashtag: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.socialService.searchByHashtag(hashtag, page, limit);
  }

  @Get('/:id')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Get post by ID' })
  async findOnePost(@Param('id') id: string) {
    return this.socialService.findOnePost(id);
  }

  @Patch('/:id')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Update post' })
  async updatePost(@Param('id') id: string, @Body() updateDto: UpdatePostDto) {
    return this.socialService.updatePost(id, updateDto);
  }

  @Post('/:id/like')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Like post' })
  async likePost(@Param('id') id: string) {
    return this.socialService.likePost(id);
  }

  @Post('/:id/unlike')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Unlike post' })
  async unlikePost(@Param('id') id: string) {
    return this.socialService.unlikePost(id);
  }

  @Post('/:id/comments')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI)
  @ApiOperation({ summary: 'Add comment to post' })
  async addComment(@Param('id') id: string, @Body() commentDto: CommentPostDto, @Req() req: any) {
    return this.socialService.addComment(id, req.user.id, commentDto);
  }

  @Delete('/:postId/comments/:commentId')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Remove comment' })
  async removeComment(@Param('postId') postId: string, @Param('commentId') commentId: string) {
    return this.socialService.removeComment(postId, commentId);
  }

  @Delete('/:id')
  @Roles(UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.PEMBELI, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete post' })
  async removePost(@Param('id') id: string) {
    await this.socialService.removePost(id);
    return { message: 'Post deleted successfully' };
  }
}
