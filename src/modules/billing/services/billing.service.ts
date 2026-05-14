import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CitizenBill } from '../../../database/schemas/citizen-bill.schema';
import { CreateBillDto, UpdateBillDto, PayBillDto, SearchBillDto, BillStatus } from '../dto/bill.dto';

@Injectable()
export class BillingService {
  constructor(@InjectModel(CitizenBill.name) private billModel: Model<CitizenBill>) {}

  async create(createDto: CreateBillDto): Promise<CitizenBill> {
    const now = new Date();
    const dueDate = new Date(now.getFullYear(), now.getMonth() + 1, 15);

    const newBill = new this.billModel({
      ...createDto,
      status: BillStatus.PENDING,
      dueDate,
      createdAt: now,
      updatedAt: now,
      paymentHistory: [],
    });
    return newBill.save();
  }

  async findAll(searchDto: SearchBillDto): Promise<{ data: CitizenBill[]; total: number }> {
    const { citizenId, billType, status, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (citizenId) filters.citizenId = citizenId;
    if (billType) filters.billType = billType;
    if (status) filters.status = status;

    const [data, total] = await Promise.all([
      this.billModel.find(filters).skip(skip).limit(limit).sort({ dueDate: -1 }),
      this.billModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOne(id: string): Promise<CitizenBill | null> {
    return this.billModel.findById(id);
  }

  async findByCitizen(citizenId: string): Promise<CitizenBill[]> {
    return this.billModel.find({ citizenId }).sort({ dueDate: -1 });
  }

  async update(id: string, updateDto: UpdateBillDto): Promise<CitizenBill | null> {
    return this.billModel.findByIdAndUpdate(
      id,
      { ...updateDto, updatedAt: new Date() },
      { new: true },
    );
  }

  async pay(id: string, payDto: PayBillDto): Promise<CitizenBill | null> {
    const bill = await this.billModel.findById(id);
    if (!bill) throw new Error('Bill not found');

    const now = new Date();
    const isLate = now > bill.dueDate;
    let lateFee = 0;

    if (isLate) {
      lateFee = Math.round((bill.amount * (bill.lateFeePercentage || 1.5)) / 100);
    }

    const totalAmount = bill.amount + lateFee;
    const paidAmount = payDto.amount;
    const remainingBalance = Math.max(0, totalAmount - ((bill.paidAmount ?? 0) + paidAmount));

    return this.billModel.findByIdAndUpdate(
      id,
      {
        paidAmount: (bill.paidAmount ?? 0) + paidAmount,
        remainingBalance,
        status: remainingBalance === 0 ? BillStatus.PAID : BillStatus.PENDING,
        $push: {
          paymentHistory: {
            amount: paidAmount,
            paymentMethod: payDto.paymentMethod,
            reference: payDto.reference,
            paidAt: now,
          },
        },
        updatedAt: now,
      },
      { new: true },
    );
  }

  async markOverdue(id: string): Promise<CitizenBill | null> {
    return this.billModel.findByIdAndUpdate(
      id,
      { status: BillStatus.OVERDUE },
      { new: true },
    );
  }

  async cancel(id: string, reason: string): Promise<CitizenBill | null> {
    return this.billModel.findByIdAndUpdate(
      id,
      { status: BillStatus.CANCELLED, cancellationReason: reason },
      { new: true },
    );
  }

  async remove(id: string): Promise<void> {
    await this.billModel.findByIdAndDelete(id);
  }

  async getOutstandingBills(): Promise<CitizenBill[]> {
    return this.billModel.find({ status: { $in: [BillStatus.PENDING, BillStatus.OVERDUE] } }).sort({ dueDate: 1 });
  }

  async getStatistics(): Promise<any> {
    const stats = await this.billModel.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
        },
      },
    ]);
    return stats;
  }
}
