import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from './company.entity';
import { CreateCompanyDto } from './dto/create-company.dto';
import { CompanyResponseDto } from './dto/company.response.dto';

@Injectable()
export class CompaniesService {
  constructor(@InjectRepository(Company) private repo: Repository<Company>) {}
  async create(dto: CreateCompanyDto): Promise<CompanyResponseDto> {
    const saved = await this.repo.save(this.repo.create(dto));
    return { id: saved.id, name: saved.name };
  }
}
