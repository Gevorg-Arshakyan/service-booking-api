import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';
import { Company } from '../companies/company.entity';
import { ServiceEntity } from '../services/service.entity';
import { User } from '../users/user.entity';
import { BookingStatus } from './booking-status';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Company, { eager: true })
  company!: Company;

  @ManyToOne(() => ServiceEntity, { eager: true })
  service!: ServiceEntity;

  @ManyToOne(() => User, { eager: true })
  customer!: User;

  @ManyToOne(() => User, { eager: true, nullable: true })
  staff?: User;
  
  @Column({ type: 'timestamptz' })
  start!: Date;

  @Column({ type: 'timestamptz' })
  end!: Date;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.PENDING })
  status!: BookingStatus;

  @CreateDateColumn()
  createdAt!: Date;
  
  @Column({ default: false })
  reminderSent!: boolean;

}
