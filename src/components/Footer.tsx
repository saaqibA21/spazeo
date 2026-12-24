import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { COMPANIES, SITE_INFO } from '../data/spazeoData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian text-ivory border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-ivory/10">
          <div className="lg:col-span-4 space-y-5">
            <BrandMark light />
            <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
              {SITE_INFO.recognition}. Bridging Indian agricultural harvests to global and domestic markets with over 25 years of export discipline.
            </p>
            <div className="pt-2 space-y-2 text-sm text-ivory/80">
              <a
                href={SITE_INFO.mobileHref}
                className="flex items-center gap-2.5 hover:text-gold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{SITE_INFO.mobile}</span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory/50">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Products', to: '/products' },
                { label: 'Our Companies', to: '/companies' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-ivory/80 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory/50">
              Group Entities
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {COMPANIES.map((company) => (
                <li key={company.index}>
                  <Link
                    to="/companies"
                    className="hover:text-gold transition-colors inline-flex items-center gap-1"
                  >
                    <span>{company.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory/50">
              Head Office
            </h3>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-sm text-ivory/75 hover:text-gold transition-colors leading-relaxed"
            >
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
              <div>
                {SITE_INFO.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="mt-2 text-xs text-ivory/50">{SITE_INFO.hours}</p>
              </div>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold hover:text-amber-300 transition-colors pt-1"
            >
              <span>Schedule a Trade Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/50">
          <p>Spazeo Group of Companies. All rights reserved.</p>
          <p>Chennai, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
};
