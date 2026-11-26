
import 'dotenv/config';

import { DataSource } from 'typeorm';
import { Product } from './products/product.entity.js';
import { Category } from './categories/category.entity.js';
import { Order } from './orders/order.entity.js';
import { OrderItem } from './orders/order-item.entity.js';
import { Payment } from './payments/entities/payment.entity.js';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Product, Category, Order, OrderItem, Payment],
  migrations: ['dist/migrations/*.js'],
  synchronize: false,
  ssl: {
    rejectUnauthorized: false,
  },
});
