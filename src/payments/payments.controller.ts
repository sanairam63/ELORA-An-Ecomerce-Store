import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreateIntentDto } from './dto/create-intent.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('createintent')
  @UseGuards(JwtAuthGuard)
  async createIntent(@CurrentUser() user: AuthUser, @Body() dto: CreateIntentDto) {
    return { success: true, data: await this.paymentsService.createIntent(user.id, dto.shippingMethod) };
  }
}
