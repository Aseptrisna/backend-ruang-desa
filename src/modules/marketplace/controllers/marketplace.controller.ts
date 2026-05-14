import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { MarketplaceService } from '../services/marketplace.service';
import { CreateProductDto, UpdateProductDto, SearchProductDto, ReviewProductDto } from '../dto/product.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('marketplace')
@ApiBearerAuth()
@Controller('marketplace')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MarketplaceController {
  constructor(private readonly marketplaceService: MarketplaceService) {}

  @Post()
  @Roles(UserRole.PELAKU_UMKM, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Create new product' })
  async createProduct(@Body() createDto: CreateProductDto) {
    return this.marketplaceService.createProduct(createDto);
  }

  @Get()
  @Roles(UserRole.PELAKU_UMKM, UserRole.PEMBELI, UserRole.WARGA, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'List all products' })
  async findAllProducts(@Query() searchDto: SearchProductDto) {
    return this.marketplaceService.findAllProducts(searchDto);
  }

  @Get('/popular')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Get popular products' })
  async getPopularProducts(@Query('limit') limit: number = 10) {
    return this.marketplaceService.getPopularProducts(limit);
  }

  @Get('/top-rated')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Get top rated products' })
  async getTopRatedProducts(@Query('limit') limit: number = 10) {
    return this.marketplaceService.getTopRatedProducts(limit);
  }

  @Get('/tag/:tag')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Search by tag' })
  async getProductsByTag(@Param('tag') tag: string) {
    return this.marketplaceService.getProductsByTag(tag);
  }

  @Get('/:id')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get product by ID' })
  async findOneProduct(@Param('id') id: string) {
    return this.marketplaceService.findOneProduct(id);
  }

  @Get('/business/:businessId')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get products by business' })
  async findByBusiness(@Param('businessId') businessId: string) {
    return this.marketplaceService.findByBusiness(businessId);
  }

  @Patch('/:id')
  @Roles(UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Update product' })
  async updateProduct(@Param('id') id: string, @Body() updateDto: UpdateProductDto) {
    return this.marketplaceService.updateProduct(id, updateDto);
  }

  @Post('/:id/review')
  @Roles(UserRole.PEMBELI, UserRole.WARGA)
  @ApiOperation({ summary: 'Add product review' })
  async addReview(@Param('id') id: string, @Body() reviewDto: ReviewProductDto, @Req() req: any) {
    return this.marketplaceService.addReview(id, req.user.id, reviewDto);
  }

  @Post('/:id/purchase')
  @Roles(UserRole.PEMBELI, UserRole.WARGA)
  @ApiOperation({ summary: 'Record product purchase' })
  async recordSale(@Param('id') id: string, @Body() body: { quantity: number }) {
    return this.marketplaceService.recordSale(id, body.quantity);
  }

  @Delete('/:id')
  @Roles(UserRole.PELAKU_UMKM, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete product' })
  async removeProduct(@Param('id') id: string) {
    await this.marketplaceService.removeProduct(id);
    return { message: 'Product deleted successfully' };
  }
}
