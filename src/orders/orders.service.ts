
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';

import { Order, OrderStatus } from './order.entity.js';
import { OrderItem } from './order-item.entity.js';
import { Product } from '../products/product.entity.js';

import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto.js';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    private readonly dataSource: DataSource,
  ) {}

  // Membuat pesanan baru
  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const orderItems: OrderItem[] = [];
    let totalAmount = 0;

    for (const item of createOrderDto.items) {
      const product = await this.productRepository.findOne({
        where: {
          id: item.productId,
          isActive: true,
        },
      });

      if (!product) {
        throw new NotFoundException(
          `Produk dengan ID ${item.productId} tidak ditemukan atau tidak aktif`,
        );
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Stok ${product.name} tidak mencukupi`,
        );
      }

      const unitPrice = Number(product.price);
      const subtotal = unitPrice * item.quantity;

      totalAmount += subtotal;

      const orderItem = this.orderItemRepository.create({
        productId: product.id,
        productName: product.name,
        unitPrice,
        quantity: item.quantity,
        subtotal,
      });

      orderItems.push(orderItem);
    }

    const order = this.orderRepository.create({
      orderNumber: `ORD-${Date.now()}`,
      customerName: createOrderDto.customerName,
      customerPhone: createOrderDto.customerPhone,
      totalAmount,
      status: OrderStatus.PENDING,
      notes: createOrderDto.notes,
      pickupDate: createOrderDto.pickupDate
        ? new Date(createOrderDto.pickupDate)
        : undefined,
      items: orderItems,
    });

    return this.orderRepository.save(order);
  }

  // Melihat semua pesanan
  async findAll(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: {
        items: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  // Melihat detail pesanan berdasarkan ID
  async findOne(id: string) {
    const order = await this.orderRepository.findOne({
      where: {
        id: id,
      },
      relations: {
        items: true,
      },
    });

    if (!order) {
      throw new NotFoundException(
        `Pesanan dengan ID ${id} tidak ditemukan`,
      );
    }

    return order;
  }

  // Mengubah status pesanan dan mengelola stok
  async updateStatus(
    id: string,
    updateOrderStatusDto: UpdateOrderStatusDto,
  ) {
    return this.dataSource.transaction(async (manager) => {
      const orderRepository = manager.getRepository(Order);
      const orderItemRepository = manager.getRepository(OrderItem);
      const productRepository = manager.getRepository(Product);

      // Mencari pesanan dan mengunci datanya selama transaction
      const order = await orderRepository.findOne({
        where: { id },
        lock: { mode: 'pessimistic_write' },
      });

      if (!order) {
        throw new NotFoundException(
          `Pesanan dengan ID ${id} tidak ditemukan`,
        );
      }

      const newStatus = updateOrderStatusDto.status;

      // Pesanan yang selesai atau dibatalkan tidak dapat diubah lagi
      if (
        order.status === OrderStatus.COMPLETED ||
        order.status === OrderStatus.CANCELLED
      ) {
        throw new BadRequestException(
          'Pesanan yang sudah selesai atau dibatalkan tidak dapat diubah',
        );
      }

      // Konfirmasi pesanan: stok dikurangi
      if (newStatus === OrderStatus.CONFIRMED) {
        if (order.status !== OrderStatus.PENDING) {
          throw new BadRequestException(
            'Hanya pesanan PENDING yang dapat dikonfirmasi',
          );
        }

        const items = await orderItemRepository.find({
          where: { orderId: order.id },
        });

        for (const item of items) {
          const product = await productRepository.findOne({
            where: { id: item.productId },
            lock: { mode: 'pessimistic_write' },
          });

          if (!product) {
            throw new NotFoundException(
              `Produk ${item.productName} tidak ditemukan`,
            );
          }

          if (product.stock < item.quantity) {
            throw new BadRequestException(
              `Stok ${product.name} tidak mencukupi`,
            );
          }

          product.stock -= item.quantity;

          await productRepository.save(product);
        }
      }

      // Pesanan mulai diproses
      else if (newStatus === OrderStatus.PROCESSING) {
        if (order.status !== OrderStatus.CONFIRMED) {
          throw new BadRequestException(
            'Pesanan harus berstatus CONFIRMED sebelum PROCESSING',
          );
        }
      }

      // Pesanan siap diambil
      else if (newStatus === OrderStatus.READY) {
        if (order.status !== OrderStatus.PROCESSING) {
          throw new BadRequestException(
            'Pesanan harus berstatus PROCESSING sebelum READY',
          );
        }
      }

      // Pesanan selesai
      else if (newStatus === OrderStatus.COMPLETED) {
        if (order.status !== OrderStatus.READY) {
          throw new BadRequestException(
            'Pesanan harus berstatus READY sebelum COMPLETED',
          );
        }
      }

      // Pembatalan pesanan
      else if (newStatus === OrderStatus.CANCELLED) {
        // Jika stok sebelumnya sudah dikurangi, kembalikan stok
        if (
          order.status === OrderStatus.CONFIRMED ||
          order.status === OrderStatus.PROCESSING ||
          order.status === OrderStatus.READY
        ) {
          const items = await orderItemRepository.find({
            where: { orderId: order.id },
          });

          for (const item of items) {
            const product = await productRepository.findOne({
              where: { id: item.productId },
              lock: { mode: 'pessimistic_write' },
            });

            if (!product) {
              throw new NotFoundException(
                `Produk ${item.productName} tidak ditemukan`,
              );
            }

            product.stock += item.quantity;

            await productRepository.save(product);
          }
        }
      }

      // Status yang tidak sesuai alur ditolak
      else {
        throw new BadRequestException(
          'Perubahan status pesanan tidak valid',
        );
      }

      // Simpan status baru
      order.status = newStatus;

      await orderRepository.save(order);

      // Mengembalikan detail pesanan terbaru
      return orderRepository.findOne({
        where: { id: order.id },
        relations: {
          items: true,
        },
      });
    });
  }
}
