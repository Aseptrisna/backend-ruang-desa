import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CitizenBill, CitizenBillSchema } from '../../database/schemas/citizen-bill.schema';
import { BillingService } from './services/billing.service';
import { BillingController } from './controllers/billing.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: CitizenBill.name, schema: CitizenBillSchema }])],
  controllers: [BillingController],
  providers: [BillingService],
  exports: [BillingService],
})
export class BillingModule {}
