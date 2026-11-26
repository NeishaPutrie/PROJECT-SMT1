
import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
  Matches,
} from 'class-validator';

import { Type } from 'class-transformer';

import { CreateOrderItemDto } from './create-order-item.dto.js';

export class CreateOrderDto {
  @ApiProperty({
    example: 'Amanda',
    description: 'Nama customer yang membuat pesanan',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  customerName: string;

  @ApiProperty({
    example: '081234567890',
    description: 'Nomor telepon customer',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Matches(/^[0-9+]+$/)
  customerPhone: string;

  @ApiProperty({
    type: [CreateOrderItemDto],
    description: 'Daftar produk yang dipesan',
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];

  @ApiPropertyOptional({
    example: 'Tolong siapkan dengan pita pink',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;

  @ApiPropertyOptional({
    example: '2026-12-01T10:00:00.000Z',
    description: 'Tanggal dan waktu pengambilan pesanan',
  })
  @IsOptional()
  @IsDateString()
  pickupDate?: string;
}
