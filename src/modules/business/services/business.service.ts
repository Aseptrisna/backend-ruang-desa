import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Business } from '../../../database/schemas/business.schema';
import { CreateBusinessDto, UpdateBusinessDto, SearchBusinessDto, VerificationStatus } from '../dto/business.dto';

@Injectable()
export class BusinessService {
  constructor(@InjectModel(Business.name) private businessModel: Model<Business>) {}

  async create(createDto: CreateBusinessDto, userId: string): Promise<Business> {
    const newBusiness = new this.businessModel({
      ...createDto,
      ownerId: userId,
      verificationStatus: VerificationStatus.PENDING,
      followers: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newBusiness.save();
  }

  async findAll(searchDto: SearchBusinessDto): Promise<{ data: Business[]; total: number }> {
    const { search, category, verificationStatus, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (category) filters.category = category;
    if (verificationStatus) filters.verificationStatus = verificationStatus;

    if (search) {
      filters.$or = [
        { businessName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.businessModel.find(filters).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.businessModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOne(id: string): Promise<Business | null> {
    return this.businessModel.findById(id);
  }

  async findByOwner(ownerId: string): Promise<Business[]> {
    return this.businessModel.find({ ownerId }).sort({ createdAt: -1 });
  }

  async findByCategory(category: string): Promise<Business[]> {
    return this.businessModel.find({ category, verificationStatus: VerificationStatus.VERIFIED }).sort({ followers: -1 });
  }

  async update(id: string, updateDto: UpdateBusinessDto): Promise<Business | null> {
    return this.businessModel.findByIdAndUpdate(id, updateDto, { new: true });
  }

  async verify(id: string, verifierId: string): Promise<Business | null> {
    return this.businessModel.findByIdAndUpdate(
      id,
      {
        verificationStatus: VerificationStatus.VERIFIED,
        verifiedBy: verifierId,
        verifiedAt: new Date(),
      },
      { new: true },
    );
  }

  async reject(id: string, reason: string): Promise<Business | null> {
    return this.businessModel.findByIdAndUpdate(
      id,
      {
        verificationStatus: VerificationStatus.REJECTED,
        rejectionReason: reason,
      },
      { new: true },
    );
  }

  async addFollower(id: string): Promise<Business | null> {
    return this.businessModel.findByIdAndUpdate(id, { $inc: { followers: 1 } }, { new: true });
  }

  async removeFollower(id: string): Promise<Business | null> {
    return this.businessModel.findByIdAndUpdate(id, { $inc: { followers: -1 } }, { new: true });
  }

  async remove(id: string): Promise<void> {
    await this.businessModel.findByIdAndDelete(id);
  }

  async getStatistics(): Promise<any> {
    const stats = await this.businessModel.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          verified: {
            $sum: {
              $cond: [{ $eq: ['$verificationStatus', VerificationStatus.VERIFIED] }, 1, 0],
            },
          },
        },
      },
    ]);
    return stats;
  }

  async getTopBusinesses(limit: number = 10): Promise<Business[]> {
    return this.businessModel.find({ verificationStatus: VerificationStatus.VERIFIED }).sort({ followers: -1 }).limit(limit);
  }
}
