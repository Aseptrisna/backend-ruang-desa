import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PatrolSchedule, PatrolScheduleSchema, PatrolCheckpoint, PatrolCheckpointSchema, PatrolScan, PatrolScanSchema } from '../../database/schemas/patrol.schema';
import { PatrolService } from './services/patrol.service';
import { PatrolController } from './controllers/patrol.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PatrolSchedule.name, schema: PatrolScheduleSchema },
      { name: PatrolCheckpoint.name, schema: PatrolCheckpointSchema },
      { name: PatrolScan.name, schema: PatrolScanSchema },
    ]),
  ],
  controllers: [PatrolController],
  providers: [PatrolService],
  exports: [PatrolService],
})
export class PatrolModule {}
