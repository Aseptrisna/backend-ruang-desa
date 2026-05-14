import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VillageFinance, VillageFinanceSchema } from '../../database/schemas/village-finance.schema';
import { FinanceService } from './services/finance.service';
import { FinanceController } from './controllers/finance.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: VillageFinance.name, schema: VillageFinanceSchema }])],
  controllers: [FinanceController],
  providers: [FinanceService],
  exports: [FinanceService],
})
export class FinanceModule {}
