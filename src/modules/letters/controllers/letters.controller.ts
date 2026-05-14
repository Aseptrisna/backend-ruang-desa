import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { LettersService } from '../services/letters.service';
import { CreateLetterDto, UpdateLetterDto, ApproveLetterDto, SearchLetterDto } from '../dto/letter.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('letters')
@ApiBearerAuth()
@Controller('letters')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LettersController {
  constructor(private readonly lettersService: LettersService) {}

  @Post()
  @Roles(UserRole.WARGA, UserRole.STAFF_DESA, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Create a new letter request' })
  async create(@Body() createLetterDto: CreateLetterDto, @Req() req: any) {
    return this.lettersService.create(createLetterDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'List all letters with filtering' })
  async findAll(@Query() searchDto: SearchLetterDto) {
    return this.lettersService.findAll(searchDto);
  }

  @Get('/statistics')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Get letter statistics' })
  async getStatistics(@Req() req: any) {
    return this.lettersService.getStatistics(req.user.id);
  }

  @Get('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Get letter by ID' })
  async findOne(@Param('id') id: string) {
    return this.lettersService.findOne(id);
  }

  @Patch('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Update letter' })
  async update(@Param('id') id: string, @Body() updateLetterDto: UpdateLetterDto) {
    return this.lettersService.update(id, updateLetterDto);
  }

  @Patch('/:id/approve')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Approve letter request' })
  async approve(@Param('id') id: string, @Body() approveDto: ApproveLetterDto, @Req() req: any) {
    return this.lettersService.approve(id, approveDto, req.user.id);
  }

  @Patch('/:id/issue')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Issue approved letter with QR code' })
  async issue(@Param('id') id: string, @Body() body: { qrCode: string }) {
    return this.lettersService.issue(id, body.qrCode);
  }

  @Patch('/:id/reject')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Reject letter request' })
  async reject(@Param('id') id: string, @Body() body: { reason: string }, @Req() req: any) {
    return this.lettersService.reject(id, body.reason, req.user.id);
  }

  @Delete('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Delete letter' })
  async remove(@Param('id') id: string) {
    await this.lettersService.remove(id);
    return { message: 'Letter deleted successfully' };
  }
}
