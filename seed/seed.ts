import 'dotenv/config';
import { DataSource } from 'typeorm';
import { join } from 'path';
import { Product } from '../src/products/entities/product.entity';

// The 12 products from products.html
const products = [
  { name: 'Radiance Vitamin C Serum', price: 68, category: 'serums', skinConcerns: ['brightening'] },
  { name: 'Hydra Silk Moisturizer', price: 54, category: 'moisturizers', skinConcerns: ['hydration'] },
  { name: 'Velvet Cleansing Balm', price: 42, category: 'cleansers', skinConcerns: ['sensitivity'] },
  { name: 'Overnight Recovery Oil', price: 76, category: 'treatments', skinConcerns: ['anti-aging', 'hydration'] },
  { name: 'Niacinamide Clarity Serum', price: 58, category: 'serums', skinConcerns: ['acne', 'brightening'] },
  { name: 'Rosewater Day Cream', price: 48, category: 'moisturizers', skinConcerns: ['hydration', 'sensitivity'] },
  { name: 'Gentle Foaming Cleanser', price: 36, category: 'cleansers', skinConcerns: ['acne', 'sensitivity'] },
  { name: 'Retinol Night Serum', price: 92, category: 'serums', skinConcerns: ['anti-aging'] },
  { name: 'The ELORA Ritual Set', price: 148, category: 'gift-sets', skinConcerns: ['hydration', 'brightening'] },
  { name: 'Hyaluronic Plumping Serum', price: 62, category: 'serums', skinConcerns: ['hydration', 'anti-aging'] },
  { name: 'Barrier Repair Balm', price: 44, category: 'moisturizers', skinConcerns: ['sensitivity'] },
  { name: 'Overnight Lip Mask', price: 28, category: 'treatments', skinConcerns: ['hydration'] },
].map((p) => ({ ...p, description: `${p.name} - luxury skincare by ELORA.`, stock: 50 }));

async function run() {
  const ds = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'elora',
    entities: [join(__dirname, '../src/**/*.entity.{ts,js}')],
    synchronize: true,
  });
  await ds.initialize();
  const repo = ds.getRepository(Product);

  const force = process.argv.includes('--force');
  if (force) await ds.query('TRUNCATE TABLE "products" RESTART IDENTITY CASCADE'); // also clears carts/reviews that point to products
  else if ((await repo.count()) > 0) {
    console.log('Products already exist. Use "npm run seed -- --force" to wipe and re-seed.');
    return ds.destroy();
  }

  await repo.save(products.map((p) => repo.create(p)));
  console.log(`Seeded ${products.length} products`);
  await ds.destroy();
}
run().catch((e) => { console.error(e); process.exit(1); });
