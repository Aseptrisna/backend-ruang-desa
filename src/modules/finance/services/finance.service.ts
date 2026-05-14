import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { VillageFinance } from '../../../database/schemas/village-finance.schema';
import { CreateFinanceRecordDto, UpdateFinanceRecordDto, SearchFinanceDto, FinanceStatus } from '../dto/finance.dto';

@Injectable()
export class FinanceService {
  constructor(@InjectModel(VillageFinance.name) private financeModel: Model<VillageFinance>) {}

  async create(createDto: CreateFinanceRecordDto, userId: string): Promise<VillageFinance> {
    const now = new Date();
    const newRecord = new this.financeModel({
      ...createDto,
      recordedBy: userId,
      status: FinanceStatus.DRAFT,
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      createdAt: now,
      updatedAt: now,
    });
    return newRecord.save();
  }

  async findAll(searchDto: SearchFinanceDto): Promise<{ data: VillageFinance[]; total: number }> {
    const { search, category, year, month, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (category) filters.category = category;
    if (year) filters.year = year;
    if (month) filters.month = month;

    if (search) {
      filters.$or = [
        { description: { $regex: search, $options: 'i' } },
        { reference: { $regex: search, $options: 'i' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.financeModel.find(filters).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.financeModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOne(id: string): Promise<VillageFinance | null> {
    return this.financeModel.findById(id);
  }

  async update(id: string, updateDto: UpdateFinanceRecordDto): Promise<VillageFinance | null> {
    return this.financeModel.findByIdAndUpdate(
      id,
      { ...updateDto, updatedAt: new Date() },
      { new: true },
    );
  }

  async approve(id: string, approverId: string): Promise<VillageFinance | null> {
    return this.financeModel.findByIdAndUpdate(
      id,
      {
        status: FinanceStatus.APPROVED,
        approvedBy: approverId,
        approvedAt: new Date(),
      },
      { new: true },
    );
  }

  async execute(id: string): Promise<VillageFinance | null> {
    return this.financeModel.findByIdAndUpdate(
      id,
      {
        status: FinanceStatus.EXECUTED,
        executedAt: new Date(),
      },
      { new: true },
    );
  }

  async reject(id: string, reason: string): Promise<VillageFinance | null> {
    return this.financeModel.findByIdAndUpdate(
      id,
      {
        status: FinanceStatus.REJECTED,
        rejectionReason: reason,
        rejectedAt: new Date(),
      },
      { new: true },
    );
  }

  async remove(id: string): Promise<void> {
    await this.financeModel.findByIdAndDelete(id);
  }

  async getYearlyReport(year: number): Promise<any> {
    const result = await this.financeModel.aggregate([
      { $match: { year } },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);
    return result;
  }

  async getMonthlyBreakdown(year: number, month: number): Promise<any> {
    const result = await this.financeModel.aggregate([
      { $match: { year, month } },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
        },
      },
    ]);
    return result;
  }

  async getSummary(): Promise<any> {
    const result = await this.financeModel.aggregate([
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
        },
      },
    ]);
    return result;
  }
}
