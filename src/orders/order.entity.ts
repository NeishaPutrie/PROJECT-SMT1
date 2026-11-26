
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

import { OrderItem } from './order-item.entity.js';

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  READY = 'READY',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    unique: true,
    length: 30,
  })
  orderNumber: string;

  @Column({
    type: 'varchar',
    length: 100,
  })
  customerName: string;

  @Column({
    type: 'varchar',
    length: 20,
  })
  customerPhone: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  totalAmount: number;

  @Column({
    type: 'varchar',
    length: 20,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @Column({
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  notes?: string;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  pickupDate?: Date;

  @OneToMany(
    'OrderItem',
    'order',
    {
      cascade: ['insert'],
    },
  )
  items: OrderItem[];

  @CreateDateColumn()
  createdAt: Date;
}
