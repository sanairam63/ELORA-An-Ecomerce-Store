import { BadRequestException, Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { CartService } from '../cart/cart.service';
import { calculateTotals } from '../common/pricing';

@Injectable()
export class PaymentsService {
  constructor(private readonly cartService: CartService) {}

  // NOTE: SIMULATED payment gateway for the lab.
  // To go live, replace the body with a real call, e.g. stripe.paymentIntents.create({...}).
  async createIntent(userId: string, shippingMethod = 'standard') {
    const cart = await this.cartService.findRawCart(userId);
    if (!cart || cart.items.length === 0) throw new BadRequestException('Your cart is empty');

    const subtotal = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
    const { total } = calculateTotals(subtotal, cart.couponCode, shippingMethod);

    const id = `pi_${randomBytes(8).toString('hex')}`;
    return {
      id,
      clientSecret: `${id}_secret_${randomBytes(8).toString('hex')}`,
      amount: Math.round(total * 100), // smallest currency unit (cents)
      currency: 'usd',
      status: 'requires_payment_method',
      simulated: true,
    };
  }
}
