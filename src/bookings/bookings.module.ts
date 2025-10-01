import { MockNotificationProvider } from '../providers/mock-notification.provider';
import { NotificationProvider } from '../providers/notification.provider';
import { NOTIFICATION_PROVIDER } from '../providers/tokens';
import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { ServiceEntity } from '../services/service.entity';
import { User } from '../users/user.entity';
import { BookingsController } from './bookings.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, ServiceEntity, User])],
  providers: [
    BookingsService,
    { provide: NOTIFICATION_PROVIDER, useClass: MockNotificationProvider },
  ],
  controllers: [BookingsController],
})
export class BookingsModule {}
