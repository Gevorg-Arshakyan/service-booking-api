import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsInt, IsOptional, IsUUID, Max, Min } from 'class-validator';
import { Transform } from 'class-transformer';
import { BookingStatus } from '../booking-status';

export class ListBookingsQueryDto {
  @ApiPropertyOptional({ example: 1, minimum: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Transform(({ value }) => {
    const n = Number(value ?? 1);
    if (!Number.isFinite(n) || n < 1) return 1;
    return Math.floor(n);
  })
  page?: number = 1;

  @ApiPropertyOptional({ example: 20, minimum: 1, maximum: 100 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  @Transform(({ value }) => {
    const n = Number(value ?? 20);
    if (!Number.isFinite(n)) return 20;
    return Math.max(1, Math.min(100, Math.floor(n)));
  })
  limit?: number = 20;

  @ApiPropertyOptional({ enum: BookingStatus })
  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  serviceId?: string;

  @ApiPropertyOptional({ description: 'Start of range (inclusive)', example: '2025-01-01T00:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  from?: string;

  @ApiPropertyOptional({ description: 'End of range (inclusive)', example: '2025-01-31T23:59:59.999Z' })
  @IsOptional()
  @IsDateString()
  to?: string;
}


