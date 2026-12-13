import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../products/entities/product.entity';
import { Cart } from '../cart/entities/cart.entity';
import { CartItem } from '../cart/entities/cart-item.entity';
import { CartService } from '../cart/cart.service';
import { CheckoutDto } from './dto/checkout.dto';
import { calculateTotals } from '../common/pricing';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orderRepo: Repository<Order>,
    private readonly cartService: CartService,
    private readonly dataSource: DataSource,
  ) {}

  async checkout(userId: string, dto: CheckoutDto) {
    const shippingMethod = dto.shippingMethod || 'standard';
    const cart = await this.cartService.findRawCart(userId);
    if (!cart || cart.items.length === 0) throw new BadRequestException('Your cart is empty');

    // One transaction: if anything fails, nothing is saved (no half-made orders, stock stays correct)
    return this.dataSource.transaction(async (manager) => {
      const items: Partial<OrderItem>[] = [];
      for (const line of cart.items) {
        // lock the product row so two checkouts can't sell the same last item
        const product = await manager.findOne(Product, { where: { id: line.productId }, lock: { mode: 'pessimistic_write' } });
        if (!product) throw new BadRequestException(`${line.name} is no longer available`);
        if (product.stock < line.quantity) throw new BadRequestException(`Only ${product.stock} of ${product.name} left in stock`);
        // use the current DB price, never a price stored client-side
        items.push({ productId: product.id, name: product.name, price: product.price, image: product.image, quantity: line.quantity });
      }

      const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
      const totals = calculateTotals(subtotal, cart.couponCode ?? undefined, shippingMethod);

      const order = await manager.save(
        manager.create(Order, {
          userId,
          orderNumber: `ELR-${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 90 + 10)}`,
          items,
          shippingAddress: { ...dto.shippingAddress },
          shippingMethod,
          paymentMethod: dto.paymentMethod,
          couponCode: cart.couponCode,
          subtotal: totals.subtotal, discount: totals.discount, shipping: totals.shipping, tax: totals.tax, total: totals.total,
        }),
      );

      for (const i of items) await manager.decrement(Product, { id: i.productId }, 'stock', i.quantity);
      await manager.delete(CartItem, { cartId: cart.id });
      await manager.update(Cart, { id: cart.id }, { couponCode: null });
      return order;
    });
  }

  listForUser(userId: string) {
    return this.orderRepo.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }

  async getForUser(userId: string, orderId: string) {
    const order = await this.orderRepo.findOneBy({ id: orderId, userId });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }
}
