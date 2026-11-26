
import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateOrderItemDto {
  @ApiProperty({
    example: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
    description: 'ID produk yang dipesan',
  })
  @IsUUID()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({
    example: 2,
    description: 'Jumlah produk yang dipesan',
  })
  @IsInt()
  @Min(1)
  quantity: number;
}
