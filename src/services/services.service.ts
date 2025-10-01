import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ServiceEntity } from './service.entity';
import { Company } from '../companies/company.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { ServiceResponseDto } from './dto/service.response.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(ServiceEntity) private readonly repo: Repository<ServiceEntity>,
    @InjectRepository(Company) private readonly companies: Repository<Company>,
  ) {}

  async findAll(): Promise<ServiceResponseDto[]> {
    const rows = await this.repo.find({ relations: ['company'] });
    return rows.map(s => ({
      id: s.id,
      name: s.name,
      durationMin: s.durationMin,
      priceCents: s.priceCents,
      companyId: s.company.id,
    }));
  }

  async create(dto: CreateServiceDto, companyId: string): Promise<ServiceResponseDto> {
    const company = await this.companies.findOne({ where: { id: companyId } });
    if (!company) throw new BadRequestException('Company not found');
    const entity = this.repo.create({ ...dto, company });
    const saved = await this.repo.save(entity);
    return {
      id: saved.id,
      name: saved.name,
      durationMin: saved.durationMin,
      priceCents: saved.priceCents,
      companyId: company.id,
    };
  }
}
