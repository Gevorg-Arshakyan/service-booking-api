import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsDateString } from 'class-validator';
import { ICreateBooking } from '../../contracts/bookings';

export class CreateBookingDto implements ICreateBooking {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  serviceId!: string;

  @ApiProperty({ example: '2025-10-05T11:00:00.000Z' })
  @IsDateString()
  start!: string;

  @ApiProperty({ example: '2025-10-05T11:30:00.000Z' })
  @IsDateString()
  end!: string;
}
