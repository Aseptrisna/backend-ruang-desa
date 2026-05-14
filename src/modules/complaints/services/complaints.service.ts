import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Complaint } from '../../../database/schemas/complaint.schema';
import {
  CreateComplaintDto,
  UpdateComplaintDto,
  AssignComplaintDto,
  RespondToComplaintDto,
  SearchComplaintDto,
  ComplaintStatus,
} from '../dto/complaint.dto';

@Injectable()
export class ComplaintsService {
  constructor(@InjectModel(Complaint.name) private complaintModel: Model<Complaint>) {}

  async create(createComplaintDto: CreateComplaintDto, complainerUserId: string): Promise<Complaint> {
    const newComplaint = new this.complaintModel({
      ...createComplaintDto,
      complainerUserId,
      status: ComplaintStatus.OPEN,
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newComplaint.save();
  }

  async findAll(searchDto: SearchComplaintDto): Promise<{ data: Complaint[]; total: number }> {
    const { search, status, category, priority, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (status) filters.status = status;
    if (category) filters.category = category;
    if (priority) filters.priority = priority;

    if (search) {
      filters.$or = [{ title: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }];
    }

    const [data, total] = await Promise.all([
      this.complaintModel.find(filters).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.complaintModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOne(id: string): Promise<Complaint | null> {
    return this.complaintModel.findById(id);
  }

  async update(id: string, updateComplaintDto: UpdateComplaintDto): Promise<Complaint | null> {
    return this.complaintModel.findByIdAndUpdate(id, updateComplaintDto, { new: true });
  }

  async assign(id: string, assignDto: AssignComplaintDto): Promise<Complaint | null> {
    return this.complaintModel.findByIdAndUpdate(
      id,
      {
        assignedStaffId: assignDto.staffId,
        status: ComplaintStatus.IN_PROGRESS,
        assignedAt: new Date(),
        assignmentNotes: assignDto.notes,
      },
      { new: true },
    );
  }

  async addComment(id: string, userId: string, comment: string): Promise<Complaint | null> {
    return this.complaintModel.findByIdAndUpdate(
      id,
      {
        $push: {
          comments: {
            userId,
            comment,
            createdAt: new Date(),
          },
        },
      },
      { new: true },
    );
  }

  async respond(id: string, respondDto: RespondToComplaintDto, staffId: string): Promise<Complaint | null> {
    const updateData: any = {
      lastResponseAt: new Date(),
      $push: {
        comments: {
          userId: staffId,
          comment: respondDto.response,
          createdAt: new Date(),
        },
      },
    };

    if (respondDto.resolution) {
      updateData.status = ComplaintStatus.RESOLVED;
      updateData.resolution = respondDto.resolution;
      updateData.resolvedAt = new Date();
    }

    return this.complaintModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async close(id: string): Promise<Complaint | null> {
    return this.complaintModel.findByIdAndUpdate(
      id,
      {
        status: ComplaintStatus.CLOSED,
        closedAt: new Date(),
      },
      { new: true },
    );
  }

  async reject(id: string, reason: string): Promise<Complaint | null> {
    return this.complaintModel.findByIdAndUpdate(
      id,
      {
        status: ComplaintStatus.REJECTED,
        rejectionReason: reason,
        rejectedAt: new Date(),
      },
      { new: true },
    );
  }

  async remove(id: string): Promise<void> {
    await this.complaintModel.findByIdAndDelete(id);
  }

  async getStatistics(): Promise<any> {
    const stats = await this.complaintModel.aggregate([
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
      { open: 0, in_progress: 0, resolved: 0, closed: 0, rejected: 0 },
    );
  }

  async getByCategory(): Promise<any> {
    return this.complaintModel.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
    ]);
  }
}
