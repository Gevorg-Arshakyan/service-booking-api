import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from '../bookings/booking.entity';
import { RemindersService } from './reminders.service';
import { MockNotificationProvider } from '../providers/mock-notification.provider';
import { NotificationProvider } from '../providers/notification.provider';
import { NOTIFICATION_PROVIDER } from '../providers/tokens';

@Module({
  imports: [ScheduleModule.forRoot(), TypeOrmModule.forFeature([Booking])],
  providers: [
    RemindersService,
    { provide: NOTIFICATION_PROVIDER, useClass: MockNotificationProvider },
  ],
})
export class RemindersModule {}
