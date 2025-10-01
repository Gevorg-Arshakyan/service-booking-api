import { Column } from 'typeorm';

export class CompanySettings {
  @Column({ default: true })
  allowSameDay!: boolean;

  @Column({ default: true })
  allowNextDay!: boolean;

  @Column({ type: 'jsonb', nullable: true })
  openingHours?: any;
  
  @Column({ default: 'UTC' })
  timezone!: string;
}
