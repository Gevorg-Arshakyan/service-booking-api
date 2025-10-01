import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive, IsString } from 'class-validator';

export class CreateServiceDto {
  @ApiProperty() @IsString() name!: string;
  @ApiProperty() @IsInt() @IsPositive() durationMin!: number;
  @ApiProperty() @IsInt() @IsPositive() priceCents!: number;
}