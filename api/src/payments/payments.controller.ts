import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('payments')
export class PaymentsController {
  constructor(private service: PaymentsService) {}

  @Post('request')
  @UseGuards(JwtAuthGuard)
  request(
    @CurrentUser() user: any,
    @Body() body: { planId: string; amount: number }
  ) {
    // amount باید ریال باشد
    return this.service.requestPayment(user.sub, body.planId, body.amount);
  }

  // Callback/وب‌هوک زرین‌پال
  @Get('callback')
  async callback(
    @Query('Authority') Authority: string,
    @Query('Status') Status: string
  ) {
    if (Status !== 'OK') return { ok: false };
    const result = await this.service.verify(Authority);
    return { ok: result.status === 'paid', refId: result.refId };
  }
}
