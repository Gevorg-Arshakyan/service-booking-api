import { Body, Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { BookingRateLimitGuard } from '../common/guards/booking-rate-limit.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingsService } from './bookings.service';
import { ListBookingsQueryDto } from './dto/list-bookings.query.dto';
import { PaginatedBookingsDto } from './dto/list-bookings.response.dto';
import { Role } from '../shared/role.enum';
import { JwtPayload } from '../auth/jwt-payload';

@ApiTags('bookings')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('bookings')
export class BookingsController {
  constructor(private readonly svc: BookingsService) {};

  @Post()
  @UseGuards(BookingRateLimitGuard)
  @Throttle({ short: { limit: 5, ttl: 60000 } })
  @ApiBody({ type: CreateBookingDto })
  create(@Req() req: any, @Body() dto: CreateBookingDto) {
    return this.svc.create(req.user as JwtPayload, dto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.STAFF)
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  @ApiOkResponse({ type: PaginatedBookingsDto })
  list(@Req() req: any, @Query() q: ListBookingsQueryDto) {
    return this.svc.paginateForCompany((req.user as JwtPayload).companyId, q);
  }

  @Get('me')
  @Throttle({ medium: { limit: 20, ttl: 60000 } })
  me(@Req() req: any) {
    return this.svc.listForUser((req.user as JwtPayload).sub);
  }
}
