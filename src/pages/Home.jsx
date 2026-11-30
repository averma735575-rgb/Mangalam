import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, RefreshCcw, ShieldCheck, Truck } from 'lucide-react';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/common/Button';
import { getFeaturedProducts, getNewArrivals, getBestSellers, getProductsOnSale } from '../data/products';
import { categories } from '../config/siteConfig';
import { SafeImage } from '../components/common/SafeImage';

const categoryImages = {
  men: '/images/products/mens-grey-tshirt-01.jpg',
  women: '/images/products/pink-lehenga-choli-01.jpg',
  kids: '/images/products/girls-pink-dress-02.jpg',
};

const benefits = [
  { icon: Truck, title: 'Free shipping', description: 'On orders above ₹500' },
  { icon: RefreshCcw, title: 'Easy returns', description: '7-day return window' },
  { icon: BadgeCheck, title: 'Quality you can trust', description: 'Thoughtful everyday style' },
  { icon: ShieldCheck, title: 'Secure checkout', description: 'Shop with confidence' },
];

const SectionTitle = ({ children, subtitle }) => (
  <div className="section-heading mb-9 text-center md:mb-11">
    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">Mangalam collection</p>
    <h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">{children}</h2>
    {subtitle && <p className="mx-auto mt-3 max-w-xl text-sm text-text-secondary md:text-base">{subtitle}</p>}
    <span className="mx-auto mt-5 block h-[2px] w-12 bg-gold" />
  </div>
);

const CollectionHeading = ({ title, to }) => (
  <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
    <div><p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/65">Curated for you</p><h2 className="font-display text-2xl font-semibold text-text-primary md:text-3xl">{title}</h2></div>
    <Link to={to} className="group inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-semibold text-primary">View all <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
  </div>
);

export const Home = () => (
  <div className="home-page bg-bg-primary">
    <section className="home-hero relative overflow-hidden">
      <div className="container relative z-10 grid min-h-[520px] grid-cols-1 items-center gap-10 py-12 md:grid-cols-[0.9fr_1.1fr] md:py-16 lg:min-h-[620px]">
        <div className="max-w-xl py-4 text-white">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">Mangalam · New season edit</span>
          <h1 className="mb-5 font-display text-4xl font-semibold leading-[1.08] text-white md:text-6xl lg:text-7xl">Everyday style, <span className="text-[#e6c879]">beautifully</span> yours.</h1>
          <p className="mb-8 max-w-lg text-base leading-7 text-white/75 md:text-lg">Find pieces for every day and every occasion, for the whole family.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/new-arrivals"><Button variant="secondary" size="lg" className="rounded-full px-7">Shop new arrivals <ArrowRight size={17} className="ml-2" /></Button></Link>
            <Link to="/offers"><Button className="rounded-full border border-white/50 bg-white/5 px-7 text-white hover:bg-white hover:text-primary" size="lg">Explore offers</Button></Link>
          </div>
          <div className="mt-9 flex items-center gap-4 text-xs text-white/70 md:text-sm"><span className="h-px w-10 bg-[#d4af37]" />Fashion for men · women · kids</div>
        </div>
        <div className="home-hero-photo relative mx-auto w-full max-w-xl overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
          <SafeImage src="/images/products/womens-red-kurta-01.jpg" alt="Model wearing a red traditional kurta" className="h-[350px] w-full object-cover object-top md:h-[480px] lg:h-[530px]" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 pt-24 text-white md:p-8 md:pt-28">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f0d892]">The festive edit</p><p className="mt-2 font-display text-2xl md:text-3xl">Made for your moments</p>
          </div>
          <div className="absolute right-4 top-4 rounded-full bg-white/95 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-primary shadow-lg md:right-6 md:top-6">New season</div>
        </div>
      </div>
      <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
    </section>

    <section className="container section-spacing">
      <SectionTitle subtitle="A little something for everyone at home.">Find your style</SectionTitle>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:gap-7">
        {categories.map((category) => (
          <Link key={category.id} to={category.path}>
            <div className="category-tile group relative aspect-[4/5] overflow-hidden rounded-2xl">
              <SafeImage src={categoryImages[category.id] || `/images/categories/${category.id}.svg`} alt={`${category.name} collection`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent transition-colors group-hover:from-black/85" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white md:p-7">
                <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">Explore collection</p><span className="mt-1 block font-display text-3xl font-semibold md:text-4xl">{category.name}</span></div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 transition-all group-hover:border-white group-hover:bg-white group-hover:text-primary"><ArrowRight size={19} /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>

    <section className="bg-bg-secondary"><div className="container section-spacing"><SectionTitle subtitle="Fresh finds to make getting dressed feel special.">Just arrived</SectionTitle><ProductGrid products={getNewArrivals()} columns={4} /><div className="mt-9 text-center"><Link to="/new-arrivals"><Button variant="outline" className="rounded-full px-7">View all new arrivals <ArrowRight size={16} className="ml-2" /></Button></Link></div></div></section>

    <section className="container section-spacing"><CollectionHeading title="Men's fashion" to="/men" /><ProductGrid products={getFeaturedProducts().filter((p) => p.category === 'men').slice(0, 4)} columns={4} /></section>
    <section className="bg-bg-secondary"><div className="container section-spacing"><CollectionHeading title="Women's fashion" to="/women" /><ProductGrid products={getFeaturedProducts().filter((p) => p.category === 'women').slice(0, 4)} columns={4} /></div></section>
    <section className="container section-spacing"><CollectionHeading title="Kids' favourites" to="/kids" /><ProductGrid products={getFeaturedProducts().filter((p) => p.category === 'kids').slice(0, 4)} columns={4} /></section>
    <section className="bg-bg-secondary"><div className="container section-spacing"><SectionTitle subtitle="The pieces our customers come back for.">Best sellers</SectionTitle><ProductGrid products={getBestSellers()} columns={4} /></div></section>
    <section className="container section-spacing"><SectionTitle subtitle="A little more style for a little less.">Offers worth a look</SectionTitle><ProductGrid products={getProductsOnSale()} columns={4} /></section>

    <section className="benefit-strip py-10 md:py-12"><div className="container"><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">{benefits.map(({ icon: Icon, title, description }) => <div key={title} className="flex items-center gap-4 lg:justify-center"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e6c879]"><Icon size={21} strokeWidth={1.7} /></span><div><h3 className="mb-0.5 font-body text-sm font-semibold text-white">{title}</h3><p className="text-xs text-white/65">{description}</p></div></div>)}</div></div></section>

    <section className="container py-14 md:py-20"><div className="newsletter-panel mx-auto max-w-5xl rounded-3xl px-5 py-10 text-center md:px-12 md:py-14"><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/70">A note from Mangalam</p><h2 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">A little style in your inbox</h2><p className="mx-auto mb-7 mt-3 max-w-lg text-sm text-text-secondary md:text-base">Get first looks at new arrivals, seasonal edits and offers picked for you.</p><form className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Email address" className="min-w-0 flex-1 rounded-full border border-border bg-white px-5 py-3 text-sm outline-none transition focus:border-primary" required /><Button type="submit" className="rounded-full px-7">Join the list <ArrowRight size={16} className="ml-2" /></Button></form></div></section>
  </div>
);
