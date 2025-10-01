import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../shared/role.enum';

export class UserProfileDto {
  @ApiProperty() id!: string;
  @ApiProperty() email!: string;
  @ApiProperty({ enum: Role }) role!: Role;
  @ApiProperty() isActive!: boolean;
  @ApiProperty() companyId!: string;
}