import { NestFactory } from '@nestjs/core';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import configuration from './config/configuration';
import { SeedModule } from './common/services/seed.module';
import { SeedService } from './common/services/seed.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    MongooseModule.forRootAsync({
      useFactory: (cfg: ConfigService) => ({
        uri: cfg.get<string>('database.uri') || 'mongodb://localhost:27017/ruangdesa',
      }),
      inject: [ConfigService],
    }),
    SeedModule,
  ],
})
class SeedAppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(SeedAppModule, {
    logger: ['log', 'error'],
  });
  const seedService = app.get(SeedService);
  console.log('🌱 Starting seed...');
  const result = await seedService.seedAll();
  console.log('✅', result.message);
  await app.close();
}

bootstrap().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
