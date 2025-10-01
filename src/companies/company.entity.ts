import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CompanySettings } from './company-settings.embedded';
import { ServiceEntity } from '../services/service.entity';
import { User } from '../users/user.entity';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  name!: string;

  @Column(type => CompanySettings)
  settings!: CompanySettings;

  @OneToMany(() => ServiceEntity, (s: ServiceEntity) => s.company)
  services!: ServiceEntity[];
  
  @OneToMany(() => User, (u) => u.company) users!: User[];
}
