import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { BillingService } from '../services/billing.service';
import { CreateBillDto, UpdateBillDto, PayBillDto, SearchBillDto } from '../dto/bill.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('billing')
@ApiBearerAuth()
@Controller('billing')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Post()
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Create new bill' })
  async create(@Body() createDto: CreateBillDto) {
    return this.billingService.create(createDto);
  }

  @Get()
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'List bills with filtering' })
  async findAll(@Query() searchDto: SearchBillDto) {
    return this.billingService.findAll(searchDto);
  }

  @Get('/statistics')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Get billing statistics' })
  async getStatistics() {
    return this.billingService.getStatistics();
  }

  @Get('/outstanding')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Get all outstanding bills' })
  async getOutstandingBills() {
    return this.billingService.getOutstandingBills();
  }

  @Get('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Get bill by ID' })
  async findOne(@Param('id') id: string) {
    return this.billingService.findOne(id);
  }

  @Get('/citizen/:citizenId')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Get bills by citizen ID' })
  async findByCitizen(@Param('citizenId') citizenId: string) {
    return this.billingService.findByCitizen(citizenId);
  }

  @Patch('/:id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Update bill' })
  async update(@Param('id') id: string, @Body() updateDto: UpdateBillDto) {
    return this.billingService.update(id, updateDto);
  }

  @Post('/:id/pay')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA, UserRole.WARGA)
  @ApiOperation({ summary: 'Record bill payment' })
  async pay(@Param('id') id: string, @Body() payDto: PayBillDto) {
    return this.billingService.pay(id, payDto);
  }

  @Patch('/:id/mark-overdue')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Mark bill as overdue' })
  async markOverdue(@Param('id') id: string) {
    return this.billingService.markOverdue(id);
  }

  @Patch('/:id/cancel')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Cancel bill' })
  async cancel(@Param('id') id: string, @Body() body: { reason: string }) {
    return this.billingService.cancel(id, body.reason);
  }

  @Delete('/:id')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete bill' })
  async remove(@Param('id') id: string) {
    await this.billingService.remove(id);
    return { message: 'Bill deleted successfully' };
  }
}
