import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Company } from '../companies/company.entity';

@Entity('services')
export class ServiceEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column('integer')
  durationMin!: number;
  
  @Column('integer')
  priceCents!: number;
  
  @ManyToOne(() => Company, { eager: true })
  company!: Company;
}
