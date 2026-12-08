import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { ScrollVideoHero } from '../components/ScrollVideoHero';
import { ProductModal } from '../components/ProductModal';
import { CountUpValue, Reveal } from '../components/Reveal';
import {
  COMPANIES,
  CORE_PILLARS,
  EXPORT_CORRIDORS,
  KEY_METRICS,
  PRODUCTS,
  ProductItem,
  REGISTERED_BODIES,
  SITE_INFO,
} from '../data/spazeoData';

const FEATURED_IDS = ['maize', 'onion', 'rice', 'coconut', 'chilli', 'groundnut'];

export const HomePage: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const featuredProducts = PRODUCTS.filter((p) => FEATURED_IDS.includes(p.id));

  return (
    <div>
      {/* 1. Autoplaying + Scroll-Driven Harvest-to-Export Video Experience */}
      <ScrollVideoHero />

      {/* 1B. Brand Statement (Relocated cleanly below the video) */}
      <section className="bg-obsidian text-ivory border-t border-ivory/10 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-ivory">
              {SITE_INFO.tagline}
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-3xl mx-auto">
              {SITE_INFO.heroLead}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Scale & Reach Numbers */}
      <section className="bg-crimson text-ivory border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-ivory/20">
            {KEY_METRICS.map((metric, idx) => (
              <Reveal
                key={metric.label}
                delay={idx * 80}
                className="lg:px-8 first:lg:pl-0 last:lg:pr-0"
              >
                <CountUpValue
                  value={metric.value}
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-gold tabular-nums"
                />
                <p className="mt-2 text-sm text-ivory/90 leading-snug">{metric.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who We Are + Global Corridors */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] text-ink">
                A Government-Recognised Export House Driven by Next-Generation Entrepreneurs
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-base text-slateink leading-relaxed">
                {SITE_INFO.aboutSummary}
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-base text-slateink leading-relaxed">
                We procure directly from farmers and primary manufacturers, operating dedicated warehouses to safeguard grading consistency, moisture standards, and container turnaround from farm gate to port.
              </p>
            </Reveal>

            <Reveal delay={220} className="pt-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-crimson mb-3">
                Active Trade Corridors
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-l border-ink/15">
                {EXPORT_CORRIDORS.map((country) => (
                  <div
                    key={country}
                    className="px-3 py-2.5 text-xs font-medium text-ink border-r border-b border-ink/15 bg-linen/60"
                  >
                    {country}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={260} className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-crimson hover:text-crimsondeep transition-colors border-b border-crimson/40 hover:border-crimson pb-1"
              >
                <span>Read Our Full Story &amp; Leadership</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <Reveal variant="scale" delay={80} className="col-span-7 overflow-hidden rounded-sm bg-linen aspect-[4/5]">
              <img
                src="/images/hero/port-shipping.jpg"
                alt="Maritime container vessel exporting agricultural cargo"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </Reveal>
            <div className="col-span-5 flex flex-col gap-4">
              <Reveal variant="scale" delay={180} className="overflow-hidden rounded-sm bg-linen aspect-square">
                <img
                  src="/images/hero/farm-fields.jpg"
                  alt="Direct farm harvest sourcing"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </Reveal>
              <Reveal variant="scale" delay={260} className="overflow-hidden rounded-sm bg-linen flex-1 min-h-[96px]">
                <img
                  src="/images/hero/logistics-hub.jpg"
                  alt="Port and warehousing logistics"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Registered Memberships */}
      <section className="bg-linen border-y border-ink/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              Registered Member Bodies &amp; Accreditations
            </h2>
            <p className="text-sm text-slateink max-w-md">
              Recognised across India's statutory export promotion councils and commodity boards.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {REGISTERED_BODIES.map((body, idx) => (
              <Reveal key={body.name} variant="scale" delay={idx * 90}>
                <div className="h-full bg-ivory border border-ink/10 rounded-sm p-4 sm:p-6 flex flex-col items-center text-center justify-between gap-3 sm:gap-4 hover:border-crimson/40 transition-colors">
                  <div className="h-14 sm:h-20 flex items-center justify-center">
                    <img
                      src={body.logo}
                      alt={body.name}
                      className="max-h-14 sm:max-h-20 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-ink">{body.name}</p>
                    <p className="text-[11px] sm:text-xs text-slateink mt-0.5 leading-snug">{body.subtitle}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Three Guiding Pillars */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink">
              Built on Quality, Performance &amp; Service
            </h2>
            <p className="mt-4 text-base text-slateink leading-relaxed">
              Every consignment reflects decades of disciplined sourcing, transparent trade communication, and long-term buyer partnerships.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {CORE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 110}>
                <article className="h-full bg-linen/70 border border-ink/10 rounded-sm p-8 flex flex-col justify-between hover:border-crimson/40 transition-colors">
                  <div>
                    <span className="font-display text-3xl text-crimson font-semibold tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="mt-3 font-display text-3xl font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <blockquote className="mt-4 text-sm font-medium text-ink/90 leading-relaxed italic border-l-2 border-golddeep pl-4">
                      “{pillar.quote}”
                    </blockquote>
                  </div>
                  <p className="mt-6 text-sm text-slateink leading-relaxed">{pillar.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Agricultural Commodities */}
      <section className="bg-obsidian text-ivory py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ivory">
                Export &amp; Domestic Commodities
              </h2>
              <p className="mt-4 text-base text-ivory/75 leading-relaxed">
                From flagship yellow maize and cured onions to spices, nuts, millets, and edible oils—inspect specifications or request container pricing directly.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 bg-gold text-obsidian text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-amber-300 transition-colors shrink-0 self-start md:self-auto"
            >
              <span>View All 16 Commodities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} variant="scale" delay={(idx % 3) * 90}>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="w-full h-full group text-left bg-burgundy/65 border border-ivory/12 rounded-sm overflow-hidden hover:border-gold/70 transition-colors flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-burgundy">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl font-semibold text-ivory group-hover:text-gold transition-colors">
                          {product.name}
                        </h3>
                        <span className="text-xs text-ivory/65">{product.channel}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-ivory/60 truncate">
                        {product.multilingual}
                      </p>
                      <p className="mt-3 text-sm text-ivory/80 leading-relaxed line-clamp-2">
                        {product.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-ivory/10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                      <span>Inspect Export Specs</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Six Group Companies Preview */}
      <section className="bg-linen py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink">
                Six Integrated Group Ventures
              </h2>
              <p className="mt-4 text-base text-slateink leading-relaxed">
                From international exim operations and public-sector tenders to solar engineering and freight logistics—each company strengthens our end-to-end trade ecosystem.
              </p>
            </div>
            <Link
              to="/companies"
              className="inline-flex items-center gap-2 px-5 py-3 border border-crimson text-crimson text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimson hover:text-ivory transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Explore Group Companies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {COMPANIES.map((company, idx) => (
              <Reveal key={company.index} delay={idx * 60}>
                <Link
                  to="/companies"
                  className="group py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center hover:bg-ivory/75 px-2 sm:px-3 -mx-2 sm:-mx-3 transition-colors"
                >
                  <div className="md:col-span-1 flex items-center justify-between md:block">
                    <span className="font-display text-2xl font-semibold text-crimson tabular-nums">
                      {company.index}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-ink/50 group-hover:text-crimson md:hidden transition-colors" />
                  </div>
                  <div className="md:col-span-4 flex items-center gap-3.5 sm:gap-4">
                    <div className="w-12 h-9 sm:w-14 sm:h-10 bg-ivory border border-ink/10 rounded-sm p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-ink group-hover:text-crimson transition-colors">
                      {company.name}
                    </h3>
                  </div>
                  <div className="md:col-span-3 text-sm font-medium text-ink/75">
                    {company.focus}
                  </div>
                  <div className="md:col-span-3 text-sm text-slateink line-clamp-2">
                    {company.description}
                  </div>
                  <div className="hidden md:flex md:col-span-1 justify-end text-ink/50 group-hover:text-crimson transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Direct Trade Desk CTA */}
      <section className="bg-crimson text-ivory py-20">
        <Reveal className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ivory">
              Ready to Source Directly from India?
            </h2>
            <p className="mt-4 text-base text-ivory/90 leading-relaxed">
              Speak directly with our Chennai trade desk for container quotes, seasonal harvest schedules, and customs-ready export specifications.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SITE_INFO.landlineHref}
              className="inline-flex items-center gap-2.5 px-6 py-4 bg-gold text-obsidian text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-amber-300 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call {SITE_INFO.landline}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-4 border border-ivory/45 text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-ivory hover:text-crimson transition-colors"
            >
              <span>Send Trade Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
