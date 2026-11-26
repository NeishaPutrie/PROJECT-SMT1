
import { PartialType } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto.js';

export class UpdateProductDto extends PartialType( //aat mengubah produk, kita tidak harus mengirim semua properti.
  CreateProductDto
) {}
