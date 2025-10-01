import { ApiProperty } from '@nestjs/swagger';

export class ServiceResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() durationMin!: number;
  @ApiProperty() priceCents!: number;
  @ApiProperty() companyId!: string;
}


