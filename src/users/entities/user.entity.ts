import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() fullName: string;
  @Column({ unique: true }) email: string;
  @Column({ select: false }) password: string;
  @Column({ type: 'varchar', nullable: true }) phone: string | null;
  @Column({ type: 'jsonb', nullable: true }) address: Record<string, string> | null;
  @Column({ default: false }) newsletter: boolean;
  @Column({ type: 'varchar', default: 'customer' }) role: string;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
