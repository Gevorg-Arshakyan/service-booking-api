import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { CompanyResponseDto } from './dto/company.response.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateCompanyDto } from './dto/create-company.dto';
import { CompaniesService } from './companies.service';

@ApiTags('companies')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('companies')
export class CompaniesController {
  constructor(private svc: CompaniesService) {}

  @Post()
  @Roles('ADMIN')
  @ApiBody({ type: CreateCompanyDto })
  @ApiOkResponse({ type: CompanyResponseDto })
  create(@Body() dto: CreateCompanyDto) {
    return this.svc.create(dto);
  }
}
