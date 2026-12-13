import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post, Put, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddCartItemDto, ApplyCouponDto, UpdateCartItemDto } from './dto/cart.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('cart')
@UseGuards(JwtAuthGuard) // every cart route needs login
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  async getCart(@CurrentUser() user: AuthUser) {
    return { success: true, data: await this.cartService.getCart(user.id) };
  }

  @Post()
  async addItem(@CurrentUser() user: AuthUser, @Body() dto: AddCartItemDto) {
    return { success: true, data: await this.cartService.addItem(user.id, dto) };
  }

  // keep static route before ':itemId'
  @Post('applycoupon')
  async applyCoupon(@CurrentUser() user: AuthUser, @Body() dto: ApplyCouponDto) {
    return { success: true, data: await this.cartService.applyCoupon(user.id, dto.code) };
  }

  @Put(':itemId')
  async updateItem(@CurrentUser() user: AuthUser, @Param('itemId', ParseUUIDPipe) itemId: string, @Body() dto: UpdateCartItemDto) {
    return { success: true, data: await this.cartService.updateItem(user.id, itemId, dto.quantity) };
  }

  @Delete(':itemId')
  async removeItem(@CurrentUser() user: AuthUser, @Param('itemId', ParseUUIDPipe) itemId: string) {
    return { success: true, data: await this.cartService.removeItem(user.id, itemId) };
  }
}
