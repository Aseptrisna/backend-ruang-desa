import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { ComplaintsService } from '../services/complaints.service';
import {
  CreateComplaintDto,
  UpdateComplaintDto,
  AssignComplaintDto,
  RespondToComplaintDto,
  SearchComplaintDto,
} from '../dto/complaint.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('complaints')
@ApiBearerAuth()
@Controller('complaints')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ComplaintsController {
  constructor(private readonly complaintsService: ComplaintsService) {}

  @Post()
  @Roles(UserRole.WARGA)
  @ApiOperation({ summary: 'Create a new complaint' })
  async create(@Body() createComplaintDto: CreateComplaintDto, @Req() req: any) {
    return this.complaintsService.create(createComplaintDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'List all complaints with filtering' })
  async findAll(@Query() searchDto: SearchComplaintDto) {
    return this.complaintsService.findAll(searchDto);
  }

  @Get('/statistics')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Get complaint statistics' })
  async getStatistics() {
    return this.complaintsService.getStatistics();
  }

  @Get('/category-breakdown')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Get complaints by category' })
  async getByCategory() {
    return this.complaintsService.getByCategory();
  }

  @Get('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Get complaint by ID' })
  async findOne(@Param('id') id: string) {
    return this.complaintsService.findOne(id);
  }

  @Patch('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Update complaint' })
  async update(@Param('id') id: string, @Body() updateComplaintDto: UpdateComplaintDto) {
    return this.complaintsService.update(id, updateComplaintDto);
  }

  @Patch('/:id/assign')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Assign complaint to staff' })
  async assign(@Param('id') id: string, @Body() assignDto: AssignComplaintDto) {
    return this.complaintsService.assign(id, assignDto);
  }

  @Post('/:id/comments')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Add comment to complaint' })
  async addComment(@Param('id') id: string, @Body() body: { comment: string }, @Req() req: any) {
    return this.complaintsService.addComment(id, req.user.id, body.comment);
  }

  @Patch('/:id/respond')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Respond to complaint' })
  async respond(@Param('id') id: string, @Body() respondDto: RespondToComplaintDto, @Req() req: any) {
    return this.complaintsService.respond(id, respondDto, req.user.id);
  }

  @Patch('/:id/close')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Close complaint' })
  async close(@Param('id') id: string) {
    return this.complaintsService.close(id);
  }

  @Patch('/:id/reject')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Reject complaint' })
  async reject(@Param('id') id: string, @Body() body: { reason: string }) {
    return this.complaintsService.reject(id, body.reason);
  }

  @Delete('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Delete complaint' })
  async remove(@Param('id') id: string) {
    await this.complaintsService.remove(id);
    return { message: 'Complaint deleted successfully' };
  }
}
