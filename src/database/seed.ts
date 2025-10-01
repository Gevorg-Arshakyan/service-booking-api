import 'dotenv/config';
import { AppDataSource } from './data-source';
import { Company } from '../companies/company.entity';
import { User } from '../users/user.entity';
import { ServiceEntity } from '../services/service.entity';
import { Role } from '../shared/role.enum';
import * as bcrypt from 'bcryptjs';

async function run() {
  await AppDataSource.initialize();

  const cRepo = AppDataSource.getRepository(Company);
  const uRepo = AppDataSource.getRepository(User);
  const sRepo = AppDataSource.getRepository(ServiceEntity);

  const company = await cRepo.save(
    cRepo.create({
      name: 'Demo Co',
      settings: {
        allowSameDay: true,
        allowNextDay: true,
        openingHours: { mon: { open: '09:00', close: '18:00' } },
        timezone: 'UTC',
      },
    }),
  );

  const password = await bcrypt.hash('password', 10);

  await uRepo.save([
    uRepo.create({ email: 'admin@demo.co', passwordHash: password, role: Role.ADMIN, company }),
    uRepo.create({ email: 'staff@demo.co', passwordHash: password, role: Role.STAFF, company }),
    uRepo.create({ email: 'customer@demo.co', passwordHash: password, role: Role.CUSTOMER, company }),
  ]);

  await sRepo.save([
    sRepo.create({ name: 'Haircut', durationMin: 30, priceCents: 1500, company }),
    sRepo.create({ name: 'Beard Trim', durationMin: 20, priceCents: 1000, company }),
  ]);

  await AppDataSource.destroy();
  console.log('seed: ok');
}

run().catch(e => { console.error(e); process.exit(1); });
