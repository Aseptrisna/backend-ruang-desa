import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from '../../../database/schemas/product.schema';
import { CreateProductDto, UpdateProductDto, SearchProductDto, ReviewProductDto } from '../dto/product.dto';

@Injectable()
export class MarketplaceService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}

  async createProduct(createDto: CreateProductDto): Promise<Product> {
    const newProduct = new this.productModel({
      ...createDto,
      rating: 0,
      reviews: [],
      sales: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return newProduct.save();
  }

  async findAllProducts(searchDto: SearchProductDto): Promise<{ data: Product[]; total: number }> {
    const { search, businessId, page = 1, limit = 10 } = searchDto;
    const skip = (page - 1) * limit;

    const filters: any = {};
    if (businessId) filters.businessId = businessId;

    if (search) {
      filters.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.productModel.find(filters).skip(skip).limit(limit).sort({ createdAt: -1 }),
      this.productModel.countDocuments(filters),
    ]);

    return { data, total };
  }

  async findOneProduct(id: string): Promise<Product | null> {
    return this.productModel.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
  }

  async findByBusiness(businessId: string): Promise<Product[]> {
    return this.productModel.find({ businessId }).sort({ createdAt: -1 });
  }

  async updateProduct(id: string, updateDto: UpdateProductDto): Promise<Product | null> {
    return this.productModel.findByIdAndUpdate(id, updateDto, { new: true });
  }

  async addReview(id: string, userId: string, reviewDto: ReviewProductDto): Promise<Product | null> {
    const review = {
      userId,
      rating: reviewDto.rating,
      comment: reviewDto.comment,
      createdAt: new Date(),
    };

    return this.productModel.findByIdAndUpdate(
      id,
      { $push: { reviews: review } },
      { new: true },
    );
  }

  async recordSale(id: string, quantity: number): Promise<Product | null> {
    return this.productModel.findByIdAndUpdate(
      id,
      {
        $inc: { sales: quantity, stock: -quantity },
      },
      { new: true },
    );
  }

  async removeProduct(id: string): Promise<void> {
    await this.productModel.findByIdAndDelete(id);
  }

  async getPopularProducts(limit: number = 10): Promise<Product[]> {
    return this.productModel.find().sort({ sales: -1 }).limit(limit);
  }

  async getTopRatedProducts(limit: number = 10): Promise<Product[]> {
    return this.productModel.find().sort({ rating: -1 }).limit(limit);
  }

  async getProductsByTag(tag: string): Promise<Product[]> {
    return this.productModel.find({ tags: { $in: [tag] } }).sort({ createdAt: -1 });
  }
}
