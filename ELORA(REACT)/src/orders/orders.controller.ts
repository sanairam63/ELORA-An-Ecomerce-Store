import { Body, Controller, Get, Param, ParseUUIDPipe, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CheckoutDto } from './dto/checkout.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('checkout')
  async checkout(@CurrentUser() user: AuthUser, @Body() dto: CheckoutDto) {
    return { success: true, data: await this.ordersService.checkout(user.id, dto) };
  }

  @Get()
  async list(@CurrentUser() user: AuthUser) {
    return { success: true, data: await this.ordersService.listForUser(user.id) };
  }

  @Get(':orderId')
  async getOne(@CurrentUser() user: AuthUser, @Param('orderId', ParseUUIDPipe) orderId: string) {
    return { success: true, data: await this.ordersService.getForUser(user.id, orderId) };
  }
}
