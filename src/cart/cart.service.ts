import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cart-item.entity';
import { Product } from '../products/entities/product.entity';
import { AddCartItemDto } from './dto/cart.dto';
import { calculateTotals, COUPONS } from '../common/pricing';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart) private readonly cartRepo: Repository<Cart>,
    @InjectRepository(CartItem) private readonly itemRepo: Repository<CartItem>,
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
  ) {}

  async getOrCreate(userId: string) {
    return (await this.cartRepo.findOneBy({ userId })) || this.cartRepo.save(this.cartRepo.create({ userId, items: [] }));
  }

  private withTotals(cart: Cart) {
    const items = [...cart.items].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return { ...cart, items, summary: calculateTotals(subtotal, cart.couponCode ?? undefined) };
  }

  async getCart(userId: string) {
    return this.withTotals(await this.getOrCreate(userId));
  }

  async addItem(userId: string, dto: AddCartItemDto) {
    const quantity = dto.quantity ?? 1;
    const product = await this.productRepo.findOneBy({ id: dto.productId });
    if (!product) throw new NotFoundException('Product not found');

    const cart = await this.getOrCreate(userId);
    const existing = cart.items.find((i) => i.productId === dto.productId);
    const newQty = (existing ? existing.quantity : 0) + quantity;
    if (newQty > product.stock) throw new BadRequestException(`Only ${product.stock} in stock`);

    if (existing) {
      await this.itemRepo.update(existing.id, { quantity: newQty });
    } else {
      await this.itemRepo.save(
        this.itemRepo.create({ cartId: cart.id, productId: product.id, name: product.name, price: product.price, image: product.image, quantity }),
      );
    }
    return this.getCart(userId);
  }

  async updateItem(userId: string, itemId: string, quantity: number) {
    const cart = await this.getOrCreate(userId);
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) throw new NotFoundException('Item not in cart');

    const product = await this.productRepo.findOneBy({ id: item.productId });
    if (product && quantity > product.stock) throw new BadRequestException(`Only ${product.stock} in stock`);

    await this.itemRepo.update(itemId, { quantity });
    return this.getCart(userId);
  }

  async removeItem(userId: string, itemId: string) {
    const cart = await this.getOrCreate(userId);
    if (!cart.items.some((i) => i.id === itemId)) throw new NotFoundException('Item not in cart');
    await this.itemRepo.delete(itemId);
    return this.getCart(userId);
  }

  async applyCoupon(userId: string, code: string) {
    if (!COUPONS[code.toUpperCase()]) throw new BadRequestException('Invalid promo code');
    const cart = await this.getOrCreate(userId);
    await this.cartRepo.update(cart.id, { couponCode: code.toUpperCase() });
    return this.getCart(userId);
  }

  findRawCart(userId: string) {
    return this.cartRepo.findOneBy({ userId });
  }
}
