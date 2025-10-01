import { Injectable, Inject } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Booking } from '../bookings/booking.entity';
import { NotificationProvider } from '../providers/notification.provider';
import { NOTIFICATION_PROVIDER } from '../providers/tokens';

@Injectable()
export class RemindersService {
  constructor(
    @InjectRepository(Booking) private bookings: Repository<Booking>,
    @Inject(NOTIFICATION_PROVIDER) private notifier: NotificationProvider,
  ) {}

  @Cron('*/60 * * * * *')
  async sendUpcomingReminders() {
    const now = new Date();
    const in60 = new Date(now.getTime() + 60 * 60 * 1000);

    const upcoming = await this.bookings.find({
      where: { reminderSent: false, start: Between(now, in60) },
      relations: ['customer', 'service'],
      order: { start: 'ASC' },
    });

    for (const b of upcoming) {
      await this.notifier.sendBookingCreated(b.customer.email, {
        kind: 'reminder',
        bookingId: b.id,
        service: b.service.name,
        start: b.start,
      });
      b.reminderSent = true;
      await this.bookings.save(b);
    }
  }
}
