import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { FinanceService } from '../services/finance.service';
import { CreateFinanceRecordDto, UpdateFinanceRecordDto, SearchFinanceDto } from '../dto/finance.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('finance')
@ApiBearerAuth()
@Controller('finance')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Post()
  @Roles(UserRole.STAFF_DESA, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Create finance record' })
  async create(@Body() createDto: CreateFinanceRecordDto, @Req() req: any) {
    return this.financeService.create(createDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN_DESA, UserRole.KEPALA_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'List finance records' })
  async findAll(@Query() searchDto: SearchFinanceDto) {
    return this.financeService.findAll(searchDto);
  }

  @Get('/report/yearly/:year')
  @Roles(UserRole.ADMIN_DESA, UserRole.KEPALA_DESA)
  @ApiOperation({ summary: 'Get yearly financial report' })
  async getYearlyReport(@Param('year') year: number) {
    return this.financeService.getYearlyReport(year);
  }

  @Get('/report/monthly/:year/:month')
  @Roles(UserRole.ADMIN_DESA, UserRole.KEPALA_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Get monthly financial breakdown' })
  async getMonthlyBreakdown(@Param('year') year: number, @Param('month') month: number) {
    return this.financeService.getMonthlyBreakdown(year, month);
  }

  @Get('/summary')
  @Roles(UserRole.ADMIN_DESA, UserRole.KEPALA_DESA)
  @ApiOperation({ summary: 'Get finance summary' })
  async getSummary() {
    return this.financeService.getSummary();
  }

  @Get('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.KEPALA_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Get finance record by ID' })
  async findOne(@Param('id') id: string) {
    return this.financeService.findOne(id);
  }

  @Patch('/:id')
  @Roles(UserRole.STAFF_DESA, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Update finance record' })
  async update(@Param('id') id: string, @Body() updateDto: UpdateFinanceRecordDto) {
    return this.financeService.update(id, updateDto);
  }

  @Patch('/:id/approve')
  @Roles(UserRole.ADMIN_DESA, UserRole.KEPALA_DESA)
  @ApiOperation({ summary: 'Approve finance record' })
  async approve(@Param('id') id: string, @Req() req: any) {
    return this.financeService.approve(id, req.user.id);
  }

  @Patch('/:id/execute')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Execute finance record' })
  async execute(@Param('id') id: string) {
    return this.financeService.execute(id);
  }

  @Patch('/:id/reject')
  @Roles(UserRole.ADMIN_DESA, UserRole.KEPALA_DESA)
  @ApiOperation({ summary: 'Reject finance record' })
  async reject(@Param('id') id: string, @Body() body: { reason: string }) {
    return this.financeService.reject(id, body.reason);
  }

  @Delete('/:id')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete finance record' })
  async remove(@Param('id') id: string) {
    await this.financeService.remove(id);
    return { message: 'Finance record deleted successfully' };
  }
}
