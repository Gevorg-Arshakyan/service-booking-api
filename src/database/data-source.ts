import 'dotenv/config';
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Company } from '../companies/company.entity';
import { User } from '../users/user.entity';
import { ServiceEntity } from '../services/service.entity';
import { Booking } from '../bookings/booking.entity';
import { AuditLog } from '../audit/audit.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT || 5432),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  entities: [Company, User, ServiceEntity, Booking, AuditLog],
  synchronize: false,
  migrations: ['src/migrations/*.ts'],
  logging: false,
});
