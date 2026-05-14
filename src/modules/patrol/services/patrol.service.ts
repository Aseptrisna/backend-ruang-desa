import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PatrolSchedule, PatrolCheckpoint, PatrolScan } from '../../../database/schemas/patrol.schema';
import {
  CreatePatrolScheduleDto,
  UpdatePatrolScheduleDto,
  CreateCheckpointDto,
  CreateScanDto,
  SearchPatrolDto,
  PatrolStatus,
} from '../dto/patrol.dto';

@Injectable()
export class PatrolService {
  constructor(
    @InjectModel(PatrolSchedule.name) private scheduleModel: Model<PatrolSchedule>,
    @InjectModel(PatrolCheckpoint.name) private checkpointModel: Model<PatrolCheckpoint>,
    @InjectModel(PatrolScan.name) private scanModel: Model<PatrolScan>,
  ) {}

  // PatrolSchedule methods
  async createSchedule(createDto: CreatePatrolScheduleDto, createdBy: string): Promise<PatrolSchedule> {
    const newSchedule = new this.scheduleModel({
      ...createDto,
      createdBy,
      status: PatrolStatus.SCHEDULED,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newSchedule.save();
  }

  async findAllSchedules(searchDto: SearchPatrolDto): Promise<{ data: PatrolSchedule[]; total: number }> {
    const { status, area, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (status) filters.status = status;
    if (area) filters.area = area;

    const [data, total] = await Promise.all([
      this.scheduleModel.find(filters).skip(skip).limit(limit).sort({ scheduledDate: -1 }),
      this.scheduleModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOneSchedule(id: string): Promise<PatrolSchedule | null> {
    return this.scheduleModel.findById(id);
  }

  async updateSchedule(id: string, updateDto: UpdatePatrolScheduleDto): Promise<PatrolSchedule | null> {
    return this.scheduleModel.findByIdAndUpdate(id, updateDto, { new: true });
  }

  async startPatrol(id: string): Promise<PatrolSchedule | null> {
    return this.scheduleModel.findByIdAndUpdate(
      id,
      {
        status: PatrolStatus.ONGOING,
        startedAt: new Date(),
      },
      { new: true },
    );
  }

  async completePatrol(id: string): Promise<PatrolSchedule | null> {
    return this.scheduleModel.findByIdAndUpdate(
      id,
      {
        status: PatrolStatus.COMPLETED,
        completedAt: new Date(),
      },
      { new: true },
    );
  }

  async cancelPatrol(id: string, reason: string): Promise<PatrolSchedule | null> {
    return this.scheduleModel.findByIdAndUpdate(
      id,
      {
        status: PatrolStatus.CANCELLED,
        cancellationReason: reason,
      },
      { new: true },
    );
  }

  async removeSchedule(id: string): Promise<void> {
    await this.scheduleModel.findByIdAndDelete(id);
  }

  // PatrolCheckpoint methods
  async createCheckpoint(createDto: CreateCheckpointDto): Promise<PatrolCheckpoint> {
    const newCheckpoint = new this.checkpointModel({
      ...createDto,
      createdAt: new Date(),
      scans: [],
    });
    return newCheckpoint.save();
  }

  async findCheckpointsByPatrol(patrolId: string): Promise<PatrolCheckpoint[]> {
    return this.checkpointModel.find({ patrolId }).sort({ createdAt: 1 });
  }

  async findOneCheckpoint(id: string): Promise<PatrolCheckpoint | null> {
    return this.checkpointModel.findById(id);
  }

  async removeCheckpoint(id: string): Promise<void> {
    await this.checkpointModel.findByIdAndDelete(id);
  }

  // PatrolScan methods
  async createScan(createDto: CreateScanDto): Promise<PatrolScan> {
    const newScan = new this.scanModel({
      ...createDto,
      createdAt: new Date(),
    });
    return newScan.save();
  }

  async findScansByCheckpoint(checkpointId: string): Promise<PatrolScan[]> {
    return this.scanModel.find({ checkpointId }).sort({ createdAt: -1 });
  }

  async findScansByMember(memberId: string): Promise<PatrolScan[]> {
    return this.scanModel.find({ memberId }).sort({ createdAt: -1 });
  }

  async removeScan(id: string): Promise<void> {
    await this.scanModel.findByIdAndDelete(id);
  }

  // Statistics
  async getPatrolStatistics(): Promise<any> {
    const stats = await this.scheduleModel.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);
    return stats;
  }

  async getCheckpointCoverage(patrolId: string): Promise<number> {
    const total = await this.checkpointModel.countDocuments({ patrolId });
    const scanned = await this.scanModel.countDocuments({ checkpointId: { $exists: true } });
    return total > 0 ? (scanned / total) * 100 : 0;
  }
}
