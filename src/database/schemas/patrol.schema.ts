import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class PatrolSchedule extends Document {
  @Prop({ required: true })
  shiftName: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  startTime: string;

  @Prop({ required: true })
  endTime: string;

  @Prop({ type: [Types.ObjectId], ref: 'Citizen' })
  assignedPersonnel: Types.ObjectId[];

  @Prop()
  location?: string;

  @Prop({ required: true, enum: ['scheduled', 'in_progress', 'completed', 'cancelled'] })
  status: string;

  @Prop()
  notes?: string;

  @Prop({ type: [{ personnel: Types.ObjectId, checkIn: Date, checkOut: Date }] })
  attendance?: Array<{ personnel: Types.ObjectId; checkIn: Date; checkOut: Date }>;
}

@Schema({ timestamps: true })
export class PatrolCheckpoint extends Document {
  @Prop({ required: true })
  checkpointName: string;

  @Prop({ required: true })
  location: string;

  @Prop()
  latitude?: number;

  @Prop()
  longitude?: number;

  @Prop()
  qrCode?: string;

  @Prop({ required: true, enum: ['aktif', 'nonaktif'] })
  status: string;
}

@Schema({ timestamps: true })
export class PatrolScan extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'Citizen' })
  scannedBy: Types.ObjectId;

  @Prop({ required: true, type: Types.ObjectId, ref: 'PatrolCheckpoint' })
  checkpointId: Types.ObjectId;

  @Prop({ required: true, type: Types.ObjectId, ref: 'PatrolSchedule' })
  scheduleId: Types.ObjectId;

  @Prop({ required: true })
  scanTime: Date;

  @Prop()
  latitude?: number;

  @Prop()
  longitude?: number;

  @Prop()
  notes?: string;
}

export const PatrolScheduleSchema = SchemaFactory.createForClass(PatrolSchedule);
export const PatrolCheckpointSchema = SchemaFactory.createForClass(PatrolCheckpoint);
export const PatrolScanSchema = SchemaFactory.createForClass(PatrolScan);

PatrolScheduleSchema.index({ date: 1, status: 1 });
PatrolCheckpointSchema.index({ status: 1 });
PatrolScanSchema.index({ scannedBy: 1, scanTime: -1 });
PatrolScanSchema.index({ checkpointId: 1 });
