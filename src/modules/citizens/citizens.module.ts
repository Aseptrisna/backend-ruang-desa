import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Citizen, CitizenSchema } from '../../database/schemas/citizen.schema';
import { CitizensService } from './services/citizens.service';
import { CitizensController } from './controllers/citizens.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Citizen.name, schema: CitizenSchema }])],
  controllers: [CitizensController],
  providers: [CitizensService],
  exports: [CitizensService, MongooseModule],
})
export class CitizensModule {}
