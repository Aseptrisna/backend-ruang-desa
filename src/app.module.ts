import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import configuration from './config/configuration';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CitizensModule } from './modules/citizens/citizens.module';
import { LettersModule } from './modules/letters/letters.module';
import { ComplaintsModule } from './modules/complaints/complaints.module';
import { FinanceModule } from './modules/finance/finance.module';
import { BillingModule } from './modules/billing/billing.module';
import { BusinessModule } from './modules/business/business.module';
import { ArticlesModule } from './modules/articles/articles.module';
import { SocialModule } from './modules/social/social.module';
import { PatrolModule } from './modules/patrol/patrol.module';
import { MarketplaceModule } from './modules/marketplace/marketplace.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/ruangdesa',
    ),
    AuthModule,
    UsersModule,
    CitizensModule,
    LettersModule,
    ComplaintsModule,
    FinanceModule,
    BillingModule,
    BusinessModule,
    ArticlesModule,
    SocialModule,
    PatrolModule,
    MarketplaceModule,
  ],
})
export class AppModule {}
