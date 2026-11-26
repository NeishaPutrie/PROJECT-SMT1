
import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

import { OrdersService } from './orders.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto.js';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
  ) {}

  // Membuat pesanan baru
  @Post()
  @ApiOperation({ summary: 'Membuat pesanan baru' })
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  // Melihat semua pesanan
  @Get()
  @ApiOperation({ summary: 'Melihat semua pesanan' })
  findAll() {
    return this.ordersService.findAll();
  }

  // Melihat detail pesanan berdasarkan ID
  @Get(':id')
  @ApiOperation({ summary: 'Melihat detail pesanan' })
  @ApiParam({ name: 'id', description: 'ID pesanan' })
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  // Mengubah status pesanan
  @Patch(':id/status')
  @ApiOperation({ summary: 'Mengubah status pesanan' })
  @ApiParam({ name: 'id', description: 'ID pesanan' })
  updateStatus(
    @Param('id') id: string,
    @Body() updateOrderStatusDto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(
      id,
      updateOrderStatusDto,
    );
  }
}
