import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { decimalTransformer } from '../../common/transformers';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ type: 'text', nullable: true }) description: string | null;
  @Column({ type: 'decimal', precision: 10, scale: 2, transformer: decimalTransformer }) price: number;
  @Index() @Column() category: string; // serums, moisturizers, cleansers, treatments, gift-sets
  @Column('text', { array: true, default: '{}' }) skinConcerns: string[];
  @Column({ type: 'varchar', nullable: true }) image: string | null;
  @Column({ type: 'int', default: 50 }) stock: number;
  @Column({ type: 'decimal', precision: 2, scale: 1, default: 0, transformer: decimalTransformer }) rating: number;
  @Column({ type: 'int', default: 0 }) numReviews: number;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
