import { Controller, Get, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserProfileDto } from './dto/user-profile.dto';

@ApiTags('users')
@ApiBearerAuth()
@Controller()
export class UsersController {
  constructor(@InjectRepository(User) private users: Repository<User>) {}

  @Get('me')
  async me(@Req() req: any): Promise<UserProfileDto | null> {
    const user = await this.users.findOne({
      where: { id: req.user.sub },
      relations: ['company'],
    });
    if (!user) return null;
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      companyId: user.company.id,
    };
  }
}
