import { Injectable } from '@nestjs/common';
import { FREE_SHIPPING_THRESHOLD, shippingOptions } from '../common/pricing';
import { ShippingRatesDto } from './dto/shipping-rates.dto';

@Injectable()
export class ShippingService {
  getRates({ total, region }: ShippingRatesDto) {
    return {
      success: true,
      data: { region: region || 'Pakistan', freeShippingThreshold: FREE_SHIPPING_THRESHOLD, options: shippingOptions(total) },
    };
  }
}
