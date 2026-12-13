import { Controller, Get, Query } from '@nestjs/common';
import { ShippingService } from './shipping.service';
import { ShippingRatesDto } from './dto/shipping-rates.dto';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get('rates')
  getRates(@Query() query: ShippingRatesDto) {
    return this.shippingService.getRates(query);
  }
}
