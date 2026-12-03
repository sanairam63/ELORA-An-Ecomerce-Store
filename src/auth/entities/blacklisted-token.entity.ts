import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

// Logged-out JWTs. Rows are cleaned up on each logout once they have expired.
@Entity('blacklisted_tokens')
export class BlacklistedToken {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Index({ unique: true }) @Column({ type: 'text' }) token: string;
  @Column({ type: 'timestamptz' }) expiresAt: Date;
}
