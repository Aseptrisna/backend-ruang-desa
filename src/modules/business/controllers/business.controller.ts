import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { BusinessService } from '../services/business.service';
import { CreateBusinessDto, UpdateBusinessDto, SearchBusinessDto } from '../dto/business.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('business')
@ApiBearerAuth()
@Controller('business')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BusinessController {
  constructor(private readonly businessService: BusinessService) {}

  @Post()
  @Roles(UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Register new business' })
  async create(@Body() createDto: CreateBusinessDto, @Req() req: any) {
    return this.businessService.create(createDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN_DESA, UserRole.PELAKU_UMKM, UserRole.PEMBELI, UserRole.WARGA)
  @ApiOperation({ summary: 'List all businesses' })
  async findAll(@Query() searchDto: SearchBusinessDto) {
    return this.businessService.findAll(searchDto);
  }

  @Get('/statistics')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get business statistics' })
  async getStatistics() {
    return this.businessService.getStatistics();
  }

  @Get('/top-businesses')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Get top businesses by followers' })
  async getTopBusinesses(@Query('limit') limit: number = 10) {
    return this.businessService.getTopBusinesses(limit);
  }

  @Get('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.PELAKU_UMKM, UserRole.PEMBELI, UserRole.WARGA)
  @ApiOperation({ summary: 'Get business by ID' })
  async findOne(@Param('id') id: string) {
    return this.businessService.findOne(id);
  }

  @Get('/owner/:ownerId')
  @Roles(UserRole.ADMIN_DESA, UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Get businesses by owner' })
  async findByOwner(@Param('ownerId') ownerId: string) {
    return this.businessService.findByOwner(ownerId);
  }

  @Patch('/:id')
  @Roles(UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Update business' })
  async update(@Param('id') id: string, @Body() updateDto: UpdateBusinessDto) {
    return this.businessService.update(id, updateDto);
  }

  @Patch('/:id/verify')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Verify business' })
  async verify(@Param('id') id: string, @Req() req: any) {
    return this.businessService.verify(id, req.user.id);
  }

  @Patch('/:id/reject')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Reject business' })
  async reject(@Param('id') id: string, @Body() body: { reason: string }) {
    return this.businessService.reject(id, body.reason);
  }

  @Post('/:id/follow')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Follow business' })
  async follow(@Param('id') id: string) {
    return this.businessService.addFollower(id);
  }

  @Post('/:id/unfollow')
  @Roles(UserRole.PEMBELI, UserRole.WARGA, UserRole.PELAKU_UMKM)
  @ApiOperation({ summary: 'Unfollow business' })
  async unfollow(@Param('id') id: string) {
    return this.businessService.removeFollower(id);
  }

  @Delete('/:id')
  @Roles(UserRole.PELAKU_UMKM, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete business' })
  async remove(@Param('id') id: string) {
    await this.businessService.remove(id);
    return { message: 'Business deleted successfully' };
  }
}
