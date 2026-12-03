import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { OrderItem } from './order-item.entity';
import { decimalTransformer } from '../../common/transformers';

const money = { type: 'decimal' as const, precision: 10, scale: 2, transformer: decimalTransformer };

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column('uuid') userId: string;
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ unique: true }) orderNumber: string;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true, eager: true })
  items: OrderItem[];

  @Column({ type: 'jsonb' }) shippingAddress: Record<string, string>;
  @Column({ type: 'varchar', default: 'standard' }) shippingMethod: string;   // standard | express | pickup
  @Column({ type: 'varchar' }) paymentMethod: string;                         // card | cod | jazzcash | paypal
  @Column({ type: 'varchar', default: 'pending' }) paymentStatus: string;     // pending | paid | failed
  @Column({ type: 'varchar', nullable: true }) couponCode: string | null;

  @Column(money) subtotal: number;
  @Column(money) discount: number;
  @Column(money) shipping: number;
  @Column(money) tax: number;
  @Column(money) total: number;

  @Column({ type: 'varchar', default: 'placed' }) status: string;             // placed | processing | shipped | delivered | cancelled
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
