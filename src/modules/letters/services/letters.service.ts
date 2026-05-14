import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Letter } from '../../../database/schemas/letter.schema';
import { CreateLetterDto, UpdateLetterDto, ApproveLetterDto, SearchLetterDto, LetterStatus } from '../dto/letter.dto';

@Injectable()
export class LettersService {
  constructor(@InjectModel(Letter.name) private letterModel: Model<Letter>) {}

  async create(createLetterDto: CreateLetterDto, userId: string): Promise<Letter> {
    const newLetter = new this.letterModel({
      ...createLetterDto,
      requesterId: userId,
      status: LetterStatus.DRAFT,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newLetter.save();
  }

  async findAll(searchDto: SearchLetterDto): Promise<{ data: Letter[]; total: number }> {
    const { search, status, category, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (status) filters.status = status;
    if (category) filters.category = category;

    if (search) {
      filters.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.letterModel.find(filters).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.letterModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOne(id: string): Promise<Letter | null> {
    return this.letterModel.findById(id);
  }

  async findByCategory(category: string): Promise<Letter[]> {
    return this.letterModel.find({ category }).sort({ createdAt: -1 });
  }

  async update(id: string, updateLetterDto: UpdateLetterDto): Promise<Letter | null> {
    return this.letterModel.findByIdAndUpdate(id, updateLetterDto, { new: true });
  }

  async approve(id: string, approveDto: ApproveLetterDto, approverId: string): Promise<Letter | null> {
    return this.letterModel.findByIdAndUpdate(
      id,
      {
        status: LetterStatus.APPROVED,
        approverId,
        approverNotes: approveDto.approverNotes,
        approvedAt: new Date(),
      },
      { new: true },
    );
  }

  async issue(id: string, qrCode: string): Promise<Letter | null> {
    return this.letterModel.findByIdAndUpdate(
      id,
      {
        status: LetterStatus.ISSUED,
        qrCode,
        issuedAt: new Date(),
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      },
      { new: true },
    );
  }

  async reject(id: string, reason: string, staffId: string): Promise<Letter | null> {
    return this.letterModel.findByIdAndUpdate(
      id,
      {
        status: LetterStatus.REJECTED,
        rejectionReason: reason,
        rejectedBy: staffId,
        rejectedAt: new Date(),
      },
      { new: true },
    );
  }

  async remove(id: string): Promise<void> {
    await this.letterModel.findByIdAndDelete(id);
  }

  async getStatistics(userId?: string): Promise<any> {
    const match = userId ? { requesterId: userId } : {};
    const stats = await this.letterModel.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    return stats.reduce(
      (acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      },
      { draft: 0, pending: 0, approved: 0, issued: 0, rejected: 0, archived: 0 },
    );
  }
}
