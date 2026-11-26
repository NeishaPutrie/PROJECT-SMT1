import { ApiProperty } from "@nestjs/swagger";
import { OrderStatus } from "../order.entity.js";
import { IsEnum, IsNotEmpty } from "class-validator";

export class UpdateOrderStatusDto {
    @ApiProperty({
        enum: OrderStatus,
        example: OrderStatus.CONFIRMED,
        description: 'Status baru pesenan',
    })
    @IsEnum(OrderStatus)
    @IsNotEmpty()
    status: OrderStatus;
}