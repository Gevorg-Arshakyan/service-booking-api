import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsObject, IsOptional, IsString } from 'class-validator';
import { ICreateCompany } from '../../contracts/companies';

export class CreateCompanyDto implements ICreateCompany {
  @ApiProperty({ example: 'Demo Co' })
  @IsString()
  name!: string;

  @ApiPropertyOptional({ example: { allowSameDay: true, allowNextDay: true } })
  @IsObject() @IsOptional()
  settings?: any;
}
