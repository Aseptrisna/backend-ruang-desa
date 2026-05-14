import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Citizen } from '../../../database/schemas/citizen.schema';
import { CreateCitizenDto, UpdateCitizenDto, SearchCitizenDto } from '../dto/citizen.dto';

@Injectable()
export class CitizensService {
  constructor(@InjectModel(Citizen.name) private citizenModel: Model<Citizen>) {}

  async create(createCitizenDto: CreateCitizenDto) {
    const existingCitizen = await this.citizenModel.findOne({ nik: createCitizenDto.nik });
    if (existingCitizen) {
      throw new BadRequestException('Citizen with this NIK already exists');
    }

    const citizen = new this.citizenModel({
      ...createCitizenDto,
      status: 'aktif',
    });

    return await citizen.save();
  }

  async findAll(query: SearchCitizenDto) {
    const { searchTerm, rtNumber, rwNumber, status, page = 1, limit = 10 } = query;
    const skip = (page - 1) * limit;

    const filter: any = {};

    if (searchTerm) {
      filter.$text = { $search: searchTerm };
    }

    if (rtNumber) filter.rtNumber = rtNumber;
    if (rwNumber) filter.rwNumber = rwNumber;
    if (status) filter.status = status;

    const [data, total] = await Promise.all([
      this.citizenModel.find(filter).skip(skip).limit(limit).exec(),
      this.citizenModel.countDocuments(filter),
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const citizen = await this.citizenModel.findById(id);
    if (!citizen) {
      throw new NotFoundException('Citizen not found');
    }
    return citizen;
  }

  async findByNik(nik: string) {
    const citizen = await this.citizenModel.findOne({ nik });
    if (!citizen) {
      throw new NotFoundException('Citizen with this NIK not found');
    }
    return citizen;
  }

  async update(id: string, updateCitizenDto: UpdateCitizenDto) {
    const citizen = await this.citizenModel.findByIdAndUpdate(id, updateCitizenDto, {
      new: true,
    });

    if (!citizen) {
      throw new NotFoundException('Citizen not found');
    }

    return citizen;
  }

  async remove(id: string) {
    const citizen = await this.citizenModel.findByIdAndDelete(id);
    if (!citizen) {
      throw new NotFoundException('Citizen not found');
    }
    return { message: 'Citizen deleted successfully' };
  }

  async getStatistics() {
    const total = await this.citizenModel.countDocuments();
    const byGender = await this.citizenModel.aggregate([
      { $group: { _id: '$gender', count: { $sum: 1 } } },
    ]);
    const byStatus = await this.citizenModel.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    return {
      totalCitizens: total,
      byGender,
      byStatus,
    };
  }

  async getByRT(rtNumber: string, rwNumber?: string) {
    const filter: any = { rtNumber };
    if (rwNumber) filter.rwNumber = rwNumber;

    return await this.citizenModel.find(filter).sort({ fullName: 1 });
  }

  async updateStatus(id: string, status: string) {
    const citizen = await this.citizenModel.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );

    if (!citizen) {
      throw new NotFoundException('Citizen not found');
    }

    return citizen;
  }
}
