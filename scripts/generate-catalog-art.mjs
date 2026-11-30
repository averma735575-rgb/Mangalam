import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { products } from '../src/data/products.js';

const root = new URL('../public/images/', import.meta.url);
const colorMap = {
  white: '#f4f1e8', black: '#252525', blue: '#416eaa', grey: '#85878a', gray: '#85878a',
  beige: '#c8ae82', maroon: '#7a243c', turquoise: '#42a9a7', cream: '#eee1c5', pink: '#dc8eae',
  navy: '#263a60', red: '#be3942', purple: '#79528f', yellow: '#e2bd45', green: '#387c59',
  gold: '#c5a33c', brown: '#79563e',
};

function garmentFor(product) {
  const key = `${product.name} ${product.subcategory}`.toLowerCase();
  if (/jeans|trouser|jogger|legging|shorts/.test(key)) return 'bottom';
  if (/saree/.test(key)) return 'saree';
  if (/dress|lehenga|salwar|ethnic wear|kurta/.test(key)) return 'dress';
  if (/blazer|jacket/.test(key)) return 'jacket';
  return 'top';
}

function colorFor(product) {
  const nameColor = Object.keys(colorMap).find(color => product.name.toLowerCase().includes(color));
  const selected = nameColor || product.colors?.[0]?.toLowerCase() || 'blue';
  return colorMap[selected] || '#547a68';
}

function art(product) {
  const garment = garmentFor(product);
  const fill = colorFor(product);
  const fabric = garment === 'bottom'
    ? '<path d="M107 126h56l-5 207-25 6-13-154-11 154-26-6z"/><path d="M104 143h59" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>'
    : garment === 'dress' || garment === 'saree'
      ? '<path d="M119 110h42l19 48 38 128-77 48-77-48 38-128z"/><path d="M97 190h86M83 250h114" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>'
      : garment === 'jacket'
        ? '<path d="M116 104l-39 17-25 84 29 12 14-39-9 129h128l-9-129 14 39 29-12-25-84-39-17-26 25z"/><path d="M128 111l20 39 20-39M148 150v153" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="4"/>'
        : '<path d="M116 105l-36 14-36 47 30 25 21-22-8 119h128l-8-119 21 22 30-25-36-47-36-14-26 25z"/><path d="M116 105l32 25 32-25M148 130v158" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>';
  const trim = garment === 'saree' ? '<path d="M69 294l69 43 81-51" fill="none" stroke="#d4af37" stroke-width="8"/>' : '';
  const title = product.name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 296 394" role="img" aria-labelledby="title"><title id="title">${title} illustration</title><rect width="296" height="394" fill="#f7f5ef"/><rect x="12" y="12" width="272" height="370" rx="9" fill="#fff"/><path d="M148 44v20m-12-10a12 12 0 1 1 24 0c0 8-12 10-12 20" fill="none" stroke="#c8b98e" stroke-width="4" stroke-linecap="round"/><g fill="${fill}" stroke="#26392f" stroke-opacity=".2" stroke-width="2" stroke-linejoin="round">${garment === 'saree' ? '<path d="M104 118h80l21 42 20 128-77 47-77-47 20-128z"/>' : ''}${garment === 'saree' ? '' : garment === 'bottom' ? '<path d="M107 126h56l-5 207-25 6-13-154-11 154-26-6z"/>' : garment === 'dress' ? '<path d="M119 110h42l19 48 38 128-77 48-77-48 38-128z"/>' : garment === 'jacket' ? '<path d="M116 104l-39 17-25 84 29 12 14-39-9 129h128l-9-129 14 39 29-12-25-84-39-17-26 25z"/>' : '<path d="M116 105l-36 14-36 47 30 25 21-22-8 119h128l-8-119 21 22 30-25-36-47-36-14-26 25z"/>'}</g>${trim}<text x="148" y="359" text-anchor="middle" fill="#526259" font-family="Arial,sans-serif" font-size="11" letter-spacing="1.5">MANGALAM · SAMPLE ART</text></svg>`;
}

await mkdir(new URL('products/', root), { recursive: true });
await mkdir(new URL('categories/', root), { recursive: true });
await mkdir(new URL('banners/', root), { recursive: true });
await mkdir(new URL('placeholders/', root), { recursive: true });
for (const product of products) {
  await writeFile(new URL(`products/${product.slug}.svg`, root), art(product));
}
for (const category of ['men', 'women', 'kids']) {
  const product = products.find(item => item.category === category);
  await writeFile(new URL(`categories/${category}.svg`, root), art(product));
}
await writeFile(new URL('banners/mangalam-fashion.svg', root), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520"><rect width="800" height="520" rx="24" fill="#f7f5ef"/><circle cx="400" cy="260" r="205" fill="#fff"/><g transform="translate(125 75) scale(1.55)">${art(products.find(p => p.id === 'MNG001')).match(/<g fill=.*?<\/g>/)?.[0] || ''}</g><text x="400" y="455" text-anchor="middle" fill="#064e3b" font-family="Georgia,serif" font-size="34">Fashion for Everyone</text></svg>`);
const placeholder = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 296 394"><rect width="296" height="394" fill="#f7f5ef"/><rect x="12" y="12" width="272" height="370" rx="9" fill="#fff"/><path d="M148 120v24m-18-12a18 18 0 1 1 36 0c0 12-18 15-18 30" fill="none" stroke="#064e3b" stroke-width="5" stroke-linecap="round"/><path d="M96 224h104" stroke="#d4af37" stroke-width="5"/><text x="148" y="270" text-anchor="middle" fill="#064e3b" font-family="Arial,sans-serif" font-size="15">Product photo</text><text x="148" y="296" text-anchor="middle" fill="#526259" font-family="Arial,sans-serif" font-size="12">not available</text></svg>`;
await writeFile(new URL('placeholders/product-placeholder.svg', root), placeholder);

// Keep image mappings local and uniquely named; generated product art is explicitly sample art.
const file = new URL('../src/data/products.js', import.meta.url);
let source = await readFile(file, 'utf8');
let productIndex = 0;
source = source.replace(/images:\s*\[[\s\S]*?\],/g, () => {
  const product = products[productIndex++];
  return `images: ["/images/products/${product.slug}.svg"],`;
});
await writeFile(file, source);
