import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, Search } from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/spazeoData';
import { ProductModal } from '../components/ProductModal';
import { Reveal } from '../components/Reveal';

interface CategoryOption {
  id: 'All' | 'Grains & Cereals' | 'Spices & Herbs' | 'Produce & Tubers' | 'Nuts & Oils';
  label: string;
  icon?: string;
}

const CATEGORIES: CategoryOption[] = [
  { id: 'All', label: 'All Commodities' },
  { id: 'Grains & Cereals', label: 'Grains & Cereals', icon: '/images/categories/grains-cereals.png' },
  { id: 'Spices & Herbs', label: 'Spices & Herbs', icon: '/images/categories/spices-herbs.png' },
  { id: 'Produce & Tubers', label: 'Produce & Tubers', icon: '/images/categories/produce-tubers.png' },
  { id: 'Nuts & Oils', label: 'Nuts & Oils', icon: '/images/categories/nuts-oils.png' },
];

export const ProductsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const paramCat = searchParams.get('category') as CategoryOption['id'] | null;
  const validInitial =
    paramCat && CATEGORIES.some((c) => c.id === paramCat) ? paramCat : 'All';

  const [activeCategory, setActiveCategory] = useState<CategoryOption['id']>(validInitial);
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.multilingual.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, query]);

  return (
    <div className="pt-20">
      <section className="bg-obsidian text-ivory py-20 lg:py-24 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <h1 className="font-display text-5xl sm:text-6xl font-semibold leading-[1.04]">
                Export &amp; Domestic Commodities
              </h1>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-5 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-2xl">
                Procured directly from India's premier agricultural belts and conditioned inside our dedicated warehousing network for domestic distribution and international maritime dispatch.
              </p>
            </Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-4">
            <label htmlFor="commodity-search" className="sr-only">
              Search commodities
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-ivory/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="commodity-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search maize, onion, chilli, origin..."
                className="w-full bg-burgundy/65 border border-ivory/20 rounded-sm pl-10 pr-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:outline-none focus:border-gold"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory border-b border-ink/10 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 grid grid-cols-5 sm:flex sm:items-center sm:justify-center gap-1 sm:gap-8">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                title={category.label}
                aria-label={category.label}
                aria-pressed={active}
                className={`group py-2 sm:py-3 px-1 sm:px-3 flex items-center justify-center border-b-2 transition-all ${
                  active
                    ? 'border-crimson bg-gold/15'
                    : 'border-transparent hover:bg-linen/60'
                }`}
              >
                {category.icon ? (
                  <img
                    src={category.icon}
                    alt={category.label}
                    className={`w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain shrink-0 transition-transform duration-300 ${
                      active
                        ? 'scale-105'
                        : 'opacity-85 group-hover:opacity-100 group-hover:scale-105'
                    }`}
                  />
                ) : (
                  <span
                    className={`w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center border rounded-sm shrink-0 transition-colors ${
                      active
                        ? 'border-crimson bg-crimson text-gold'
                        : 'border-ink/15 bg-linen text-ink/75 group-hover:border-crimson/40'
                    }`}
                  >
                    <LayoutGrid className="w-5 h-5 sm:w-7 sm:h-7" />
                  </span>
                )}
                <span className="sr-only">{category.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="py-16 text-center border border-ink/10 rounded-sm bg-linen/50">
              <p className="font-display text-2xl text-ink">
                No commodities matched “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="mt-4 px-5 py-2.5 bg-crimson text-ivory text-xs font-semibold uppercase tracking-wider rounded-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((product, idx) => (
                <Reveal key={product.id} variant="scale" delay={(idx % 4) * 75}>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="w-full h-full group text-left bg-linen/55 border border-ink/10 rounded-sm overflow-hidden hover:border-crimson transition-colors flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-parchment/40">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between w-full">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="font-display text-2xl font-semibold text-ink group-hover:text-crimson transition-colors">
                            {product.name}
                          </h2>
                          <span className="text-[11px] font-medium text-slateink">
                            {product.category}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slateink line-clamp-2 leading-relaxed">
                          {product.multilingual}
                        </p>
                        <p className="mt-3 text-sm text-ink/80 line-clamp-2 leading-relaxed">
                          {product.summary}
                        </p>
                      </div>
                      <div className="mt-5 pt-3 border-t border-ink/10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-crimson group-hover:text-crimsondeep transition-colors">
                        <span>{product.channel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
