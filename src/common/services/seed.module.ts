import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../../database/schemas/user.schema';
import { Citizen, CitizenSchema } from '../../database/schemas/citizen.schema';
import { Letter, LetterSchema } from '../../database/schemas/letter.schema';
import { Complaint, ComplaintSchema } from '../../database/schemas/complaint.schema';
import { VillageFinance, VillageFinanceSchema } from '../../database/schemas/village-finance.schema';
import { CitizenBill, CitizenBillSchema } from '../../database/schemas/citizen-bill.schema';
import { Business, BusinessSchema } from '../../database/schemas/business.schema';
import { Product, ProductSchema } from '../../database/schemas/product.schema';
import { SeedService } from './seed.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Citizen.name, schema: CitizenSchema },
      { name: Letter.name, schema: LetterSchema },
      { name: Complaint.name, schema: ComplaintSchema },
      { name: VillageFinance.name, schema: VillageFinanceSchema },
      { name: CitizenBill.name, schema: CitizenBillSchema },
      { name: Business.name, schema: BusinessSchema },
      { name: Product.name, schema: ProductSchema },
    ]),
  ],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
