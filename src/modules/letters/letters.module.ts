import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Letter, LetterSchema } from '../../database/schemas/letter.schema';
import { LettersService } from './services/letters.service';
import { LettersController } from './controllers/letters.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Letter.name, schema: LetterSchema }])],
  controllers: [LettersController],
  providers: [LettersService],
  exports: [LettersService],
})
export class LettersModule {}
