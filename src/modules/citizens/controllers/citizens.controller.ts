import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { CitizensService } from '../services/citizens.service';
import { CreateCitizenDto, UpdateCitizenDto, SearchCitizenDto } from '../dto/citizen.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../database/schemas/user.schema';

@ApiTags('Citizens')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('api/v1/citizens')
export class CitizensController {
  constructor(private readonly citizensService: CitizensService) {}

  @Post()
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Create citizen' })
  async create(@Body() createCitizenDto: CreateCitizenDto) {
    return this.citizensService.create(createCitizenDto);
  }

  @Get()
  @Roles(
    UserRole.ADMIN_DESA,
    UserRole.KEPALA_DESA,
    UserRole.STAFF_DESA,
    UserRole.RT_RW,
  )
  @ApiOperation({ summary: 'Get all citizens with search/filter' })
  async findAll(@Query() query: SearchCitizenDto) {
    return this.citizensService.findAll(query);
  }

  @Get('statistics')
  @Roles(
    UserRole.ADMIN_DESA,
    UserRole.KEPALA_DESA,
    UserRole.SUPER_ADMIN,
  )
  @ApiOperation({ summary: 'Get citizen statistics' })
  async getStatistics() {
    return this.citizensService.getStatistics();
  }

  @Get('by-rt/:rtNumber')
  @Roles(UserRole.RT_RW, UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Get citizens by RT/RW' })
  async getByRT(@Param('rtNumber') rtNumber: string, @Query('rwNumber') rwNumber?: string) {
    return this.citizensService.getByRT(rtNumber, rwNumber);
  }

  @Get(':id')
  @Roles(
    UserRole.ADMIN_DESA,
    UserRole.KEPALA_DESA,
    UserRole.STAFF_DESA,
    UserRole.RT_RW,
  )
  @ApiOperation({ summary: 'Get citizen by ID' })
  async findOne(@Param('id') id: string) {
    return this.citizensService.findOne(id);
  }

  @Get('nik/:nik')
  @Roles(
    UserRole.ADMIN_DESA,
    UserRole.STAFF_DESA,
  )
  @ApiOperation({ summary: 'Get citizen by NIK' })
  async findByNik(@Param('nik') nik: string) {
    return this.citizensService.findByNik(nik);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN_DESA, UserRole.STAFF_DESA)
  @ApiOperation({ summary: 'Update citizen' })
  async update(@Param('id') id: string, @Body() updateCitizenDto: UpdateCitizenDto) {
    return this.citizensService.update(id, updateCitizenDto);
  }

  @Patch(':id/status')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Update citizen status' })
  async updateStatus(@Param('id') id: string, @Body() { status }: { status: string }) {
    return this.citizensService.updateStatus(id, status);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN_DESA)
  @ApiOperation({ summary: 'Delete citizen' })
  async remove(@Param('id') id: string) {
    return this.citizensService.remove(id);
  }
}
