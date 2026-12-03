import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { Cart } from './cart.entity';
import { Product } from '../../products/entities/product.entity';
import { decimalTransformer } from '../../common/transformers';

@Entity('cart_items')
export class CartItem {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column('uuid') cartId: string;
  @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cartId' })
  cart: Relation<Cart>;

  @Column('uuid') productId: string;
  @ManyToOne(() => Product, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'productId' })
  product: Product;

  @Column() name: string;
  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalTransformer }) price: number;
  @Column({ type: 'varchar', nullable: true }) image: string | null;
  @Column({ type: 'int', default: 1 }) quantity: number;
  @CreateDateColumn() createdAt: Date;
}
