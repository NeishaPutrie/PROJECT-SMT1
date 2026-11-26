import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { PaymentsService } from "./payments.service.js";
import { CreatePaymentDto } from "./dto/create-payment.dto.js";

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
  ) {}

  @Post()
  create(@Body() CreatePaymentDto: CreatePaymentDto) {
    return this.paymentsService.create(CreatePaymentDto);
  }

  @Get()
  findAll() {
    return this.paymentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(id);
  }
}