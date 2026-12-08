import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CountUpValue, Reveal } from '../components/Reveal';
import {
  EXPORT_CORRIDORS,
  KEY_METRICS,
  LEADERSHIP,
  REGISTERED_BODIES,
  SITE_INFO,
} from '../data/spazeoData';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="bg-obsidian text-ivory py-20 lg:py-28 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <h1 className="font-display text-5xl sm:text-6xl font-semibold leading-[1.04]">
                Over 25 Years of Agricultural Export Leadership
              </h1>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-base sm:text-lg text-ivory/80 leading-relaxed max-w-2xl">
                {SITE_INFO.brandName} stands as a beacon of innovation and determination in the agricultural sector, driven by young, ambitious entrepreneurs connecting global and domestic markets.
              </p>
            </Reveal>
          </div>
          <Reveal variant="scale" delay={140} className="lg:col-span-5">
            <div className="aspect-[16/10] overflow-hidden rounded-sm bg-burgundy">
              <img
                src="/images/hero/port-shipping.jpg"
                alt="Spazeo Group international maritime trade"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-4xl font-semibold text-ink leading-tight">
              A Comprehensive Agricultural Value Chain
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7 space-y-6 text-base text-slateink leading-relaxed">
            <p>
              Our journey spans across diverse ventures, each addressing a critical stage of the agricultural value chain. From sourcing and distributing prime raw harvests to maintaining dedicated warehousing, ensuring seamless port logistics, and bridging domestic and international trade, we have built an integrated ecosystem.
            </p>
            <p>
              At Spazeo, we grow every single day—exploring new trade corridors, refining grading processes, and creating enduring commercial partnerships. For entrepreneurial youth looking to make a lasting impact, we serve as a gateway to shared prosperity—shaping the future of agricultural trade, one venture at a time.
            </p>
          </Reveal>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-ink/10 pt-12">
          {KEY_METRICS.map((m, idx) => (
            <Reveal key={m.label} delay={idx * 80}>
              <CountUpValue
                value={m.value}
                className="font-display text-4xl sm:text-5xl font-semibold text-crimson tabular-nums"
              />
              <p className="mt-1.5 text-sm text-slateink">{m.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-linen py-20 lg:py-24 border-y border-ink/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-ink">
              Executive Leadership
            </h2>
            <p className="mt-3 text-base text-slateink">
              Seasoned stewardship paired with next-generation operational leadership across all six group entities.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader, idx) => (
              <Reveal key={leader.name} variant="scale" delay={(idx % 3) * 90}>
                <article className="h-full bg-ivory border border-ink/10 rounded-sm overflow-hidden flex flex-col hover:border-crimson/40 transition-colors">
                  <div className="aspect-[4/3] bg-parchment/45 overflow-hidden flex items-center justify-center">
                    {leader.image ? (
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-contain pt-4 px-4"
                      />
                    ) : (
                      <div className="w-full h-full bg-crimson text-ivory flex items-center justify-center">
                        <span className="font-display text-5xl font-semibold text-gold">
                          {leader.initials}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-crimson">
                        {leader.title}
                      </p>
                    </div>
                    <ul className="mt-4 pt-4 border-t border-ink/10 space-y-1 text-sm text-slateink">
                      {leader.affiliations.map((aff) => (
                        <li key={aff}>{aff}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div>
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-8">
                Registered Trade Memberships
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {REGISTERED_BODIES.map((b, idx) => (
                <Reveal key={b.name} variant="scale" delay={idx * 90}>
                  <div className="h-full bg-linen/60 border border-ink/10 rounded-sm p-4 sm:p-6 flex flex-col items-center text-center gap-3 sm:gap-4">
                    <img
                      src={b.logo}
                      alt={b.name}
                      className="h-14 sm:h-20 w-auto object-contain"
                    />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-ink">{b.name}</p>
                      <p className="text-[11px] sm:text-xs text-slateink mt-0.5 leading-snug">{b.subtitle}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="border-t border-ink/10 pt-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Export Destinations
              </h2>
              <p className="mt-2 text-sm text-slateink">
                {EXPORT_CORRIDORS.join(' · ')}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-crimson text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimsondeep transition-colors shrink-0 self-start"
            >
              <span>Partner With Spazeo</span>
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
