import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { ServiceResponseDto } from './dto/service.response.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../shared/role.enum';
import { CreateServiceDto } from './dto/create-service.dto';
import { ServicesService } from './services.service';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('services')
@ApiBearerAuth()
@Controller('services')
export class ServicesController {
  constructor(private readonly svc: ServicesService) {}

  @Get()
  @Public()
  @ApiOkResponse({ type: [ServiceResponseDto] })
  list() {
    return this.svc.findAll();
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Roles(Role.ADMIN, Role.STAFF)
  @ApiBody({ type: CreateServiceDto })
  @ApiOkResponse({ type: ServiceResponseDto })
  async create(@Req() req: any, @Body() dto: CreateServiceDto) {
    return this.svc.create(dto, req.user.companyId);
  }
}
