import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get port(): number { return this.config.get<number>('PORT', 3000); }
  get dbHost(): string { return this.config.get<string>('POSTGRES_HOST')!; }
  get dbPort(): number { return this.config.get<number>('POSTGRES_PORT', 5432); }
  get dbUser(): string { return this.config.get<string>('POSTGRES_USER')!; }
  get dbPass(): string { return this.config.get<string>('POSTGRES_PASSWORD')!; }
  get dbName(): string { return this.config.get<string>('POSTGRES_DB')!; }
  get jwtSecret(): string { return this.config.get<string>('JWT_SECRET')!; }
  get jwtExpires(): string { return this.config.get<string>('JWT_EXPIRES', '2d'); }
}


