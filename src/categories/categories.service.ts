
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Category } from './category.entity.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  // GET: mengambil semua kategori
  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find();
  }

  // GET: mengambil satu kategori berdasarkan ID
  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: {
        products: true,
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  // POST: membuat kategori baru
  async create(data: CreateCategoryDto): Promise<Category> {
    const existingCategory = await this.categoryRepository.findOneBy({
      name: data.name,
    });

    if (existingCategory) {
      throw new ConflictException('Category name already exists');
    }

    const newCategory = this.categoryRepository.create(data);

    return this.categoryRepository.save(newCategory);
  }

  // PATCH: memperbarui kategori
  async update(
    id: string,
    data: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.findOne(id);

    if (data.name && data.name !== category.name) {
      const existingCategory = await this.categoryRepository.findOneBy({
        name: data.name,
      });

      if (existingCategory) {
        throw new ConflictException('Category name already exists');
      }
    }

    Object.assign(category, data);

    return this.categoryRepository.save(category);
  }

  // DELETE: menghapus kategori
  async remove(id: string): Promise<{ message: string }> {
    const category = await this.findOne(id);

    if (category.products.length > 0) {
      throw new ConflictException(
        'Cannot delete category because it has products',
      );
    }

    await this.categoryRepository.remove(category);

    return {
      message: `${category.name} deleted successfully`,
    };
  }
}
