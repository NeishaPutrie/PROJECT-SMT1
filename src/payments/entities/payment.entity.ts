import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Order } from "../../orders/order.entity.js";

export enum PaymentMethod {
    CASH = 'CASH',
    TRANSFER = 'TRANSFER',
    QRIS = 'QRIS',
}

export enum PaymentStatus {
    PAID = 'PAID',
}

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid', unique: true})
    orderId: string;

    @Column({ type: 'decimal', precision: 12, scale: 2})
    amount: number;

      @Column({
    type: 'varchar',
    length: 20,
  })
  method: PaymentMethod;

  @Column({
    type: 'varchar',
    length: 20,
    default: PaymentStatus.PAID,
  })
  status: PaymentStatus;

  @CreateDateColumn()
  paidAt: Date;

  @OneToOne(() => Order, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' })
  order: Order;

}
