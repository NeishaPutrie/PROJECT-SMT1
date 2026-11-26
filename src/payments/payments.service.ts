
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';

import { Payment, PaymentStatus } from './entities/payment.entity.js';
import { Order, OrderStatus } from '../orders/order.entity.js';

import { CreatePaymentDto } from './dto/create-payment.dto.js';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,

    private readonly dataSource: DataSource,
  ) {}

  // Membuat pembayaran
  async create(createPaymentDto: CreatePaymentDto) {
    return this.dataSource.transaction(async (manager) => {
      const paymentRepository = manager.getRepository(Payment);
      const orderRepository = manager.getRepository(Order);

      const order = await orderRepository.findOne({
        where: { id: createPaymentDto.orderId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!order) {
        throw new NotFoundException(
          'Pesanan tidak ditemukan',
        );
      }

      if (order.status === OrderStatus.CANCELLED) {
        throw new BadRequestException(
          'Pesanan sudah dibatalkan',
        );
      }

      if (order.status === OrderStatus.PENDING) {
        throw new BadRequestException(
          'Pesanan harus dikonfirmasi terlebih dahulu',
        );
      }

      const existingPayment = await paymentRepository.findOne({
        where: { orderId: order.id },
      });

      if (existingPayment) {
        throw new BadRequestException(
          'Pesanan sudah dibayar',
        );
      }

      const orderAmount = Number(order.totalAmount);
      const paymentAmount = Number(createPaymentDto.amount);

      if (paymentAmount !== orderAmount) {
        throw new BadRequestException(
          'Jumlah pembayaran harus sama dengan total pesanan',
        );
      }

      const payment = paymentRepository.create({
        orderId: order.id,
        amount: paymentAmount,
        method: createPaymentDto.method,
        status: PaymentStatus.PAID,
      });

      return paymentRepository.save(payment);
    });
  }

  // Melihat semua pembayaran
  async findAll() {
    return this.paymentRepository.find({
      relations: {
        order: true,
      },
      order: {
        paidAt: 'DESC',
      },
    });
  }

  // Melihat detail pembayaran
  async findOne(id: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id },
      relations: {
        order: true,
      },
    });

    if (!payment) {
      throw new NotFoundException(
        'Pembayaran tidak ditemukan',
      );
    }

    return payment;
  }
}
