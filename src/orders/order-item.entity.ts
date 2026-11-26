
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Order } from './order.entity.js';
import { Product } from '../products/product.entity.js';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'uuid',
  })
  orderId: string;

  @Column({
    type: 'uuid',
  })
  productId: string;

  @Column({
    type: 'varchar',
    length: 100,
  })
  productName: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
  })
  unitPrice: number;

  @Column({
    type: 'int',
  })
  quantity: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
  })
  subtotal: number;

  // Relasi ke Order
  @ManyToOne(
    'Order',
    'items',
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({ name: 'orderId' })
  order: Order;

  // Relasi ke Product
  @ManyToOne(
    () => Product,
    {
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'productId' })
  product: Product;
}
