import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PRODUCTS, SITE_INFO } from '../data/spazeoData';
import { Reveal } from '../components/Reveal';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCommodity = searchParams.get('commodity') || '';
  const initialCompany = searchParams.get('company') || '';

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    commodity: initialCommodity,
    message: initialCompany
      ? `Trade inquiry regarding ${initialCompany}: `
      : initialCommodity
      ? `Requesting export pricing and availability for ${initialCommodity}.`
      : '',
  });

  useEffect(() => {
    if (initialCommodity) {
      setForm((prev) => ({
        ...prev,
        commodity: initialCommodity,
        message:
          prev.message ||
          `Requesting export pricing and availability for ${initialCommodity}.`,
      }));
    }
  }, [initialCommodity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      <section className="bg-obsidian text-ivory py-20 lg:py-24 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold leading-[1.04]">
              Get in Touch
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-2xl">
              Connect directly with our export and domestic trade desk at Ten Square Building, Koyambedu, Chennai.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Chennai Head Office
              </h2>
              <p className="mt-2 text-sm text-slateink">{SITE_INFO.recognition}</p>
            </div>

            <div className="space-y-6 border-t border-ink/10 pt-6">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slateink">
                    Phone
                  </p>
                  <p className="mt-1 text-base font-medium text-ink tabular-nums">
                    <a href={SITE_INFO.mobileHref} className="hover:text-crimson">
                      {SITE_INFO.mobile}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slateink">
                    Email
                  </p>
                  <p className="mt-1 text-base font-medium text-ink">
                    <a href={`mailto:${SITE_INFO.email}`} className="hover:text-crimson">
                      {SITE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slateink">
                    Address
                  </p>
                  <div className="mt-1 text-sm text-ink leading-relaxed">
                    {SITE_INFO.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <a
                    href={SITE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-crimson hover:text-crimsondeep transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slateink">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-sm text-ink">{SITE_INFO.hours}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            {submitted ? (
              <div className="bg-linen border border-crimson/30 rounded-sm p-8 sm:p-10 space-y-4">
                <div className="w-10 h-10 bg-crimson text-ivory flex items-center justify-center rounded-sm">
                  <Check className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display text-3xl font-semibold text-ink">
                  Thanks for Submitting Your Inquiry
                </h3>
                <p className="text-sm text-slateink leading-relaxed">
                  Your message has been prepared for our trade desk. Click below if you would also like to dispatch it directly via your email client to {SITE_INFO.email}.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                      `Trade Inquiry${form.commodity ? `: ${form.commodity}` : ''} - ${form.firstName} ${form.lastName}`
                    )}&body=${encodeURIComponent(
                      `From: ${form.firstName} ${form.lastName} (${form.email})\nCommodity: ${form.commodity || 'General'}\n\n${form.message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-crimson text-ivory text-xs font-semibold uppercase tracking-wider rounded-sm"
                  >
                    <span>Send via Email Client</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-3 border border-ink/20 text-xs font-semibold uppercase tracking-wider rounded-sm text-ink"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-linen/65 border border-ink/12 rounded-sm p-7 sm:p-10 space-y-5"
              >
                <h2 className="font-display text-3xl font-semibold text-ink">
                  Feel Free to Drop Us a Message
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                      First Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                      Commodity of Interest
                    </label>
                    <select
                      value={form.commodity}
                      onChange={(e) => setForm({ ...form, commodity: e.target.value })}
                      className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                    >
                      <option value="">General Trade Inquiry</option>
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share destination port, quantity, packaging preference, or business inquiry details..."
                    className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-crimson text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimsondeep transition-colors"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4 text-gold" />
                </button>
              </form>
            )}
          </Reveal>
        </div>

        {/* Interactive Click-to-Open Google Map */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-14 pt-12 border-t border-ink/10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Head Office Location
              </h2>
              <p className="mt-1.5 text-sm text-slateink">
                {SITE_INFO.addressLines.join(', ')}
              </p>
            </div>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-crimson text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimsondeep transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-4 h-4 text-gold" />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Spazeo Group Chennai Head Office in Google Maps"
              className="group block relative w-full h-[320px] sm:h-[400px] bg-linen border border-ink/15 rounded-sm overflow-hidden hover:border-crimson transition-colors"
            >
              <iframe
                title="Spazeo Group Chennai Head Office Map"
                src={SITE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 pointer-events-none"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-obsidian/92 text-ivory border border-gold/40 rounded-sm px-4 py-3 flex items-center justify-between gap-4 shadow-lg pointer-events-none">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                    Ten Square Building, Koyambedu
                  </p>
                  <p className="text-xs text-ivory/80 mt-0.5 truncate">
                    2nd Floor, Office No. 321, 100 Feet Road, Chennai - 600107
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gold shrink-0">
                  <span>View Map</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
