import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Review } from './entities/review.entity';
import { ProductQueryDto } from './dto/product-query.dto';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly productRepo: Repository<Product>,
    @InjectRepository(Review) private readonly reviewRepo: Repository<Review>,
  ) {}

  async findAll(q: ProductQueryDto) {
    const qb = this.productRepo.createQueryBuilder('p');

    if (q.category) {
      qb.andWhere('p.category IN (:...categories)', { categories: q.category.split(',').map((c) => c.trim().toLowerCase()) });
    }
    if (q.skinConcern) {
      // array "overlap" operator: product has at least one of the requested concerns
      qb.andWhere('p.skinConcerns && CAST(:concerns AS text[])', { concerns: q.skinConcern.split(',').map((c) => c.trim().toLowerCase()) });
    }
    if (q.minPrice !== undefined) qb.andWhere('p.price >= :minPrice', { minPrice: q.minPrice });
    if (q.maxPrice !== undefined) qb.andWhere('p.price <= :maxPrice', { maxPrice: q.maxPrice });

    if (q.sort === 'price_asc') qb.orderBy('p.price', 'ASC');
    else if (q.sort === 'price_desc') qb.orderBy('p.price', 'DESC');
    else qb.orderBy('p.createdAt', 'DESC');

    const page = q.page || 1;
    const limit = q.limit || 12;
    const [items, total] = await qb.skip((page - 1) * limit).take(limit).getManyAndCount();
    return { success: true, items, page, limit, total, pages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const product = await this.productRepo.findOneBy({ id });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async getReviews(productId: string) {
    await this.findOne(productId);
    const reviews = await this.reviewRepo.find({ where: { productId }, relations: { user: true }, order: { createdAt: 'DESC' } });
    // only expose the reviewer's name, not their other details
    return reviews.map((r) => ({ ...r, user: { id: r.user.id, fullName: r.user.fullName } }));
  }

  async addReview(productId: string, userId: string, dto: CreateReviewDto) {
    await this.findOne(productId);
    if (await this.reviewRepo.findOneBy({ productId, userId })) {
      throw new ConflictException('You have already reviewed this product');
    }
    const review = await this.reviewRepo.save(this.reviewRepo.create({ ...dto, productId, userId }));

    // keep the product's rating summary up to date
    const agg = await this.reviewRepo
      .createQueryBuilder('r')
      .select('AVG(r.rating)', 'avg')
      .addSelect('COUNT(*)', 'count')
      .where('r.productId = :productId', { productId })
      .getRawOne();
    await this.productRepo.update(productId, {
      rating: Math.round(parseFloat(agg.avg) * 10) / 10,
      numReviews: parseInt(agg.count, 10),
    });
    return review;
  }
}
