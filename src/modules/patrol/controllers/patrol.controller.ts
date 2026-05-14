import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { PatrolService } from '../services/patrol.service';
import {
  CreatePatrolScheduleDto,
  UpdatePatrolScheduleDto,
  CreateCheckpointDto,
  CreateScanDto,
  SearchPatrolDto,
} from '../dto/patrol.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('patrol')
@ApiBearerAuth()
@Controller('patrol')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatrolController {
  constructor(private readonly patrolService: PatrolService) {}

  // PatrolSchedule endpoints
  @Post('/schedule')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Create patrol schedule' })
  async createSchedule(@Body() createDto: CreatePatrolScheduleDto, @Req() req: any) {
    return this.patrolService.createSchedule(createDto, req.user.id);
  }

  @Get('/schedule')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'List patrol schedules' })
  async findAllSchedules(@Query() searchDto: SearchPatrolDto) {
    return this.patrolService.findAllSchedules(searchDto);
  }

  @Get('/statistics')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get patrol statistics' })
  async getStatistics() {
    return this.patrolService.getPatrolStatistics();
  }

  @Get('/schedule/:id')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get patrol schedule by ID' })
  async findOneSchedule(@Param('id') id: string) {
    return this.patrolService.findOneSchedule(id);
  }

  @Patch('/schedule/:id')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Update patrol schedule' })
  async updateSchedule(@Param('id') id: string, @Body() updateDto: UpdatePatrolScheduleDto) {
    return this.patrolService.updateSchedule(id, updateDto);
  }

  @Patch('/schedule/:id/start')
  @Roles(UserRole.RT_RW)
  @ApiOperation({ summary: 'Start patrol' })
  async startPatrol(@Param('id') id: string) {
    return this.patrolService.startPatrol(id);
  }

  @Patch('/schedule/:id/complete')
  @Roles(UserRole.RT_RW)
  @ApiOperation({ summary: 'Complete patrol' })
  async completePatrol(@Param('id') id: string) {
    return this.patrolService.completePatrol(id);
  }

  @Patch('/schedule/:id/cancel')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Cancel patrol' })
  async cancelPatrol(@Param('id') id: string, @Body() body: { reason: string }) {
    return this.patrolService.cancelPatrol(id, body.reason);
  }

  @Delete('/schedule/:id')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete patrol schedule' })
  async removeSchedule(@Param('id') id: string) {
    await this.patrolService.removeSchedule(id);
    return { message: 'Patrol schedule deleted successfully' };
  }

  // PatrolCheckpoint endpoints
  @Post('/checkpoint')
  @Roles(UserRole.RT_RW)
  @ApiOperation({ summary: 'Create checkpoint' })
  async createCheckpoint(@Body() createDto: CreateCheckpointDto) {
    return this.patrolService.createCheckpoint(createDto);
  }

  @Get('/checkpoint/patrol/:patrolId')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get checkpoints for patrol' })
  async findCheckpointsByPatrol(@Param('patrolId') patrolId: string) {
    return this.patrolService.findCheckpointsByPatrol(patrolId);
  }

  @Get('/checkpoint/:id')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get checkpoint by ID' })
  async findOneCheckpoint(@Param('id') id: string) {
    return this.patrolService.findOneCheckpoint(id);
  }

  @Delete('/checkpoint/:id')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete checkpoint' })
  async removeCheckpoint(@Param('id') id: string) {
    await this.patrolService.removeCheckpoint(id);
    return { message: 'Checkpoint deleted successfully' };
  }

  // PatrolScan endpoints
  @Post('/scan')
  @Roles(UserRole.RT_RW)
  @ApiOperation({ summary: 'Create scan record' })
  async createScan(@Body() createDto: CreateScanDto) {
    return this.patrolService.createScan(createDto);
  }

  @Get('/scan/checkpoint/:checkpointId')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get scans for checkpoint' })
  async findScansByCheckpoint(@Param('checkpointId') checkpointId: string) {
    return this.patrolService.findScansByCheckpoint(checkpointId);
  }

  @Get('/scan/member/:memberId')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get scans by member' })
  async findScansByMember(@Param('memberId') memberId: string) {
    return this.patrolService.findScansByMember(memberId);
  }

  @Delete('/scan/:id')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete scan' })
  async removeScan(@Param('id') id: string) {
    await this.patrolService.removeScan(id);
    return { message: 'Scan deleted successfully' };
  }

  @Get('/coverage/:patrolId')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get checkpoint coverage for patrol' })
  async getCheckpointCoverage(@Param('patrolId') patrolId: string) {
    const coverage = await this.patrolService.getCheckpointCoverage(patrolId);
    return { coverage };
  }
}
