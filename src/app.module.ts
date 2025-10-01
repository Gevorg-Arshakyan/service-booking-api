import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import 'dotenv/config';
import { Company } from './companies/company.entity';
import { User } from './users/user.entity';
import { ServiceEntity } from './services/service.entity';
import { Booking } from './bookings/booking.entity';
import { AuditLog } from './audit/audit.entity';
import { AuthModule } from './auth/auth.module';
import { BookingsModule } from './bookings/bookings.module';
import { ServicesModule } from './services/services.module';
import { UsersModule } from './users/users.module';
import { APP_GUARD, APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { AuditInterceptor } from './audit/audit.interceptor';
import { ThrottlerExceptionFilter } from './common/filters/throttler-exception.filter';
import { RemindersModule } from './reminders/reminders.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppConfigModule } from './config/config.module';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    AppConfigModule,
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => [
        {
          name: 'short',
          ttl: 1000, // 1 varkyan
          limit: 10, // 10 requests
        },
        {
          name: 'medium',
          ttl: 60000,
          limit: 100,
        },
        {
          name: 'long',
          ttl: 3600000,
          limit: 1000,
        },
      ],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        host: cfg.get<string>('POSTGRES_HOST'),
        port: cfg.get<number>('POSTGRES_PORT', 5432),
        username: cfg.get<string>('POSTGRES_USER'),
        password: cfg.get<string>('POSTGRES_PASSWORD'),
        database: cfg.get<string>('POSTGRES_DB'),
        entities: [Company, User, ServiceEntity, Booking, AuditLog],
        autoLoadEntities: true,
        synchronize: false,
        logging: false,
      }),
    }),
    // Needed for AuditInterceptor's InjectRepository(AuditLog)
    TypeOrmModule.forFeature([AuditLog]),

    AuthModule,
    UsersModule,
    ServicesModule,
    BookingsModule,
    RemindersModule,

  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_INTERCEPTOR, useClass: AuditInterceptor },
    { provide: APP_FILTER, useClass: ThrottlerExceptionFilter },
  ],
})
export class AppModule {}
