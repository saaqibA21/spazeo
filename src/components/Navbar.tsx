import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ContainerMenuIcon } from './ContainerMenuIcon';
import { COMPANIES, SITE_INFO } from '../data/spazeoData';

const NAV_ITEMS = [
  { label: 'Home', to: '/', note: 'Harvest to Export' },
  { label: 'About', to: '/about', note: '25+ Years & Leadership' },
  { label: 'Products', to: '/products', note: '16 Agricultural Commodities' },
  { label: 'Our Companies', to: '/companies', note: 'Six Group Ventures' },
  { label: 'Gallery', to: '/gallery', note: 'Warehouse & Port Operations' },
  { label: 'Careers', to: '/careers', note: 'Chennai Opportunities' },
  { label: 'Contact', to: '/contact', note: 'Trade Desk & Head Office' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHomeHero = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isHomeHero
            ? 'bg-gradient-to-b from-obsidian/85 via-obsidian/45 to-transparent text-ivory'
            : 'bg-ivory/95 backdrop-blur-md text-ink border-b border-ink/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <Link to="/" aria-label="Spazeo Group of Companies Home">
            <BrandMark light={isHomeHero} />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-[13px] font-medium tracking-wide transition-colors py-1 border-b-2 ${
                    isActive
                      ? isHomeHero
                        ? 'border-gold text-gold'
                        : 'border-crimson text-crimson'
                      : isHomeHero
                      ? 'border-transparent text-ivory/85 hover:text-ivory hover:border-ivory/40'
                      : 'border-transparent text-ink/75 hover:text-ink hover:border-ink/30'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href={SITE_INFO.landlineHref}
              className={`inline-flex items-center gap-2 text-xs font-medium tabular-nums transition-colors ${
                isHomeHero ? 'text-ivory/85 hover:text-ivory' : 'text-slateink hover:text-ink'
              }`}
            >
              <Phone className={`w-3.5 h-3.5 ${isHomeHero ? 'text-gold' : 'text-crimson'}`} />
              <span>{SITE_INFO.landline}</span>
            </a>
            <Link
              to="/contact"
              className={`px-4 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors ${
                isHomeHero
                  ? 'bg-gold text-obsidian hover:bg-amber-300'
                  : 'bg-crimson text-ivory hover:bg-crimsondeep'
              }`}
            >
              Trade Inquiry
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className={`lg:hidden p-1.5 rounded-sm transition-opacity hover:opacity-85 ${
              isHomeHero ? 'text-ivory' : 'text-ink'
            }`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <ContainerMenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-obsidian/75 backdrop-blur-sm flex justify-end"
          onClick={() => setMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div
            className="w-full max-w-sm bg-obsidian text-ivory h-full overflow-y-auto border-l border-gold/25 flex flex-col justify-between p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-ivory/10">
                <BrandMark light />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-2 border border-ivory/20 rounded-sm text-ivory hover:border-gold hover:text-gold transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-4 divide-y divide-ivory/10" aria-label="Mobile menu">
                {NAV_ITEMS.map((item, index) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `group py-3.5 flex items-center justify-between transition-colors ${
                        isActive ? 'text-gold' : 'text-ivory hover:text-gold'
                      }`
                    }
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-base text-ivory/40 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-2xl font-semibold">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold/70" />
                  </NavLink>
                ))}
              </nav>

              <div className="mt-6">
                <Link
                  to="/contact"
                  className="block text-center px-5 py-3 bg-crimson text-ivory text-xs font-semibold uppercase tracking-wider rounded-sm"
                >
                  Trade Inquiry
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-ivory/15 space-y-3 text-xs text-ivory/75">
              <p className="font-semibold uppercase tracking-[0.14em] text-ivory/45">
                Group Entities
              </p>
              <div className="grid grid-cols-1 gap-1">
                {COMPANIES.map((c) => (
                  <Link
                    key={c.index}
                    to="/companies"
                    className="hover:text-gold transition-colors"
                  >
                    {c.index}. {c.name}
                  </Link>
                ))}
              </div>
              <div className="pt-2 space-y-1.5">
                <a
                  href={SITE_INFO.mobileHref}
                  className="flex items-center gap-2 hover:text-gold tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>{SITE_INFO.mobile} / {SITE_INFO.landline}</span>
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-2 hover:text-gold"
                >
                  <Mail className="w-3.5 h-3.5 text-gold" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                  <span>Ten Square Building, Koyambedu, Chennai - 600107</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
