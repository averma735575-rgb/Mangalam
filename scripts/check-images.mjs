import { readFile } from 'node:fs/promises';
import { products } from '../src/data/products.js';

const root = new URL('../public/', import.meta.url);
const errors = [];
const seenPaths = new Map();
const required = [
  '/images/banners/mangalam-fashion.svg',
  '/images/categories/men.svg',
  '/images/categories/women.svg',
  '/images/categories/kids.svg',
  '/images/placeholders/product-placeholder.svg',
];

async function inspect(path, label) {
  if (!path?.startsWith('/images/')) {
    errors.push(`${label}: image path is not a local /images path (${path || 'missing'})`);
    return null;
  }
  if (!/\.(svg|png|jpe?g|webp)$/i.test(path)) {
    errors.push(`${label}: unsupported image extension (${path})`);
    return null;
  }
  try {
    const content = await readFile(new URL(`.${path}`, root));
    if (content.length === 0) errors.push(`${label}: image file is empty (${path})`);
    if (path.endsWith('.svg') && !content.toString('utf8').includes('<svg')) {
      errors.push(`${label}: invalid SVG content (${path})`);
    }
    if (/\.jpe?g$/i.test(path) && !(content[0] === 0xff && content[1] === 0xd8 && content[2] === 0xff)) {
      errors.push(`${label}: invalid JPEG content (${path})`);
    }
    return content;
  } catch {
    errors.push(`${label}: missing image file (${path})`);
    return null;
  }
}

console.log('Product image audit');
for (const product of products) {
  const path = product.images?.[0];
  const content = await inspect(path, `${product.id} ${product.name}`);
  if (path && seenPaths.has(path)) errors.push(`${product.id} ${product.name}: shares primary image with ${seenPaths.get(path)} (${path})`);
  else if (path) seenPaths.set(path, `${product.id} ${product.name}`);
  const kind = path?.toLowerCase().endsWith('.svg') ? 'sample garment illustration' : 'stock photo sample';
  console.log(`${product.id} | ${product.name} | ${path || 'missing'} | ${content ? kind : 'MISSING'}`);
}
for (const path of required) await inspect(path, `Site image ${path}`);
console.log(`\n${products.length} products audited. Photos are stock samples, not verified photographs of Mangalam inventory.`);
if (errors.length) {
  console.error('\nImage issues:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('All mapped product, category, banner, and fallback files exist and are readable.');
}
