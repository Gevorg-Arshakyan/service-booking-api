import { ApiProperty } from '@nestjs/swagger';
import { BookingStatus } from '../booking-status';

export class BookingItemDto {
  @ApiProperty() id!: string;
  @ApiProperty() serviceName!: string;
  @ApiProperty() customerEmail!: string;
  @ApiProperty() start!: Date;
  @ApiProperty() end!: Date;
  @ApiProperty({ enum: BookingStatus })
  status!: BookingStatus;
}

export class PaginatedBookingsDto {
  @ApiProperty({ type: [BookingItemDto] }) items!: BookingItemDto[];
  @ApiProperty() page!: number;
  @ApiProperty() limit!: number;
  @ApiProperty() total!: number;
}


