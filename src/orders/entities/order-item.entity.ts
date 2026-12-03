import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { Order } from './order.entity';
import { decimalTransformer } from '../../common/transformers';

// A snapshot of what was bought (name/price at purchase time)
@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column('uuid') orderId: string;
  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' })
  order: Relation<Order>;

  @Column({ type: 'uuid', nullable: true }) productId: string | null;
  @Column() name: string;
  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalTransformer }) price: number;
  @Column({ type: 'varchar', nullable: true }) image: string | null;
  @Column({ type: 'int' }) quantity: number;
}
