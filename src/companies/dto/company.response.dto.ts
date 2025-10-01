import { ApiProperty } from '@nestjs/swagger';

export class CompanyResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty() name!: string;
}


