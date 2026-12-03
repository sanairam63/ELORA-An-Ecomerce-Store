import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Product } from './product.entity';
import { User } from '../../users/entities/user.entity';

@Entity('reviews')
@Unique(['productId', 'userId']) // one review per user per product
export class Review {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column('uuid') productId: string;
  @ManyToOne(() => Product, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'productId' })
  product: Product;

  @Column('uuid') userId: string;
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'int' }) rating: number;
  @Column({ type: 'varchar', nullable: true }) title: string | null;
  @Column({ type: 'text' }) comment: string;
  @CreateDateColumn() createdAt: Date;
}
