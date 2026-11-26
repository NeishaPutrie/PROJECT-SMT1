import {
  IsUUID,
  IsNotEmpty,
  IsEnum,
  IsNumber,
  Min,
} from 'class-validator';

import { PaymentMethod } from '../entities/payment.entity.js';

export class CreatePaymentDto {
  @IsUUID()
  @IsNotEmpty()
  orderId: string;

  @IsNumber()
  @Min(1)
  amount: number;

  @IsEnum(PaymentMethod)
  method: PaymentMethod;
}