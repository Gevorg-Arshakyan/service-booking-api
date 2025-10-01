import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOptionsWhere, Repository } from 'typeorm';
import { Booking } from './booking.entity';
import { ServiceEntity } from '../services/service.entity';
import { User } from '../users/user.entity';
import { checkBookingRules } from './rules';
import { NotificationProvider } from '../providers/notification.provider';
import { NOTIFICATION_PROVIDER } from '../providers/tokens';
import { CreateBookingDto } from './dto/create-booking.dto';
import { ListBookingsQueryDto } from './dto/list-bookings.query.dto';
import { PaginatedBookingsDto, BookingItemDto } from './dto/list-bookings.response.dto';
import { BookingStatus } from './booking-status';
import { 
  BusinessException, 
  ErrorCode, 
  BookingRulesViolationException, 
  TimeslotAlreadyBookedException, 
  CrossCompanyAccessException 
} from '../common/exceptions/business.exception';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking) private bookings: Repository<Booking>,
    @InjectRepository(ServiceEntity) private services: Repository<ServiceEntity>,
    @InjectRepository(User) private users: Repository<User>,
    @Inject(NOTIFICATION_PROVIDER) private notifier: NotificationProvider,

  ) {}

  async create(userPayload: { sub: string; companyId: string }, dto: CreateBookingDto) {
    const service = await this.services.findOne({
      where: { id: dto.serviceId },
      relations: ['company'],
    });
    if (!service) {
      throw new BusinessException('Service not found', ErrorCode.SERVICE_NOT_FOUND, 404);
    }

    if (service.company.id !== userPayload.companyId) {
      throw new CrossCompanyAccessException();
    }

    const customer = await this.users.findOne({ where: { id: userPayload.sub } });
    if (!customer) {
      throw new BusinessException('User not found', ErrorCode.USER_NOT_FOUND, 404);
    }

    const start = new Date(dto.start);
    const end = new Date(dto.end);

    const ruleViolation = checkBookingRules(service.company, start, end);
    if (ruleViolation) {
      throw new BookingRulesViolationException(ruleViolation);
    }

    const overlap = await this.bookings
      .createQueryBuilder('b')
      .where('b.serviceId = :sid', { sid: service.id })
      .andWhere('b.status != :cancelled', { cancelled: BookingStatus.CANCELLED })
      .andWhere('b.start < :end AND b.end > :start', { start, end })
      .getOne();

    if (overlap) {
      throw new TimeslotAlreadyBookedException();
    }

    const booking = this.bookings.create({
      company: service.company,
      service,
      customer,
      start,
      end,
      status: BookingStatus.PENDING,
    });
    const saved = await this.bookings.save(booking);
    try {
      await this.notifier.sendBookingCreated(customer.email, {
        kind: 'created',
        bookingId: saved.id,
        service: service.name,
        start: saved.start,
      });
    } catch (e) {}
    return saved;
  }

  listForCompany(companyId: string) {
    return this.bookings.find({ where: { company: { id: companyId } }, order: { start: 'DESC' } });
  }
  listForUser(userId: string) {
    return this.bookings.find({ where: { customer: { id: userId } }, order: { start: 'DESC' } });
  }

  async paginateForCompany(companyId: string, q: ListBookingsQueryDto): Promise<PaginatedBookingsDto> {
    const page = q.page ?? 1;
    const limit = q.limit ?? 20;
    const where: FindOptionsWhere<Booking> = { company: { id: companyId } } as FindOptionsWhere<Booking>;
    if (q.status) where.status = q.status;
    if (q.serviceId) where.service = { id: q.serviceId } as any;
    if (q.from || q.to) {
      const from = q.from ? new Date(q.from) : undefined;
      const to = q.to ? new Date(q.to) : undefined;
      if (from && to) where.start = Between(from, to) as any;
      else if (from) where.start = Between(from, new Date(8640000000000000)) as any;
      else if (to) where.start = Between(new Date(0), to) as any;
    }

    const [rows, total] = await this.bookings.findAndCount({
      where,
      relations: ['service', 'customer'],
      order: { start: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    const items: BookingItemDto[] = rows.map(b => ({
      id: b.id,
      serviceName: b.service.name,
      customerEmail: b.customer.email,
      start: b.start,
      end: b.end,
      status: b.status,
    }));

    return { items, page, limit, total };
  }
}
