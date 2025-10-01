import { CreateDateColumn, Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @CreateDateColumn()
  at!: Date;

  @Column()
  actorId!: string;

  @Column()
  action!: string;
  
  @Column('jsonb', { nullable: true })
  meta?: any;
}
