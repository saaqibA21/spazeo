import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CAREERS, SITE_INFO } from '../data/spazeoData';
import { Reveal } from '../components/Reveal';

export const CareersPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState(CAREERS[0].title);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    cvUrl: '',
    linkedinUrl: '',
    statement: '',
  });

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setSubmitted(false);
    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
  };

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
              Careers at Spazeo
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-3xl">
              At Spazeo, we empower our team to think big, take initiative, and grow alongside us. Whether you are an experienced professional, an entrepreneur at heart, or a curious intern eager to learn, join us in shaping the future of agricultural trade.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-8">
              Open Positions in Chennai
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CAREERS.map((role, idx) => (
              <Reveal key={role.id} delay={(idx % 2) * 100}>
                <article className="h-full bg-linen/65 border border-ink/12 rounded-sm p-8 flex flex-col justify-between hover:border-crimson/40 transition-colors">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-ink/10">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                          {role.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slateink">
                          {role.department} · {role.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleApplyClick(role.title)}
                        className="px-4 py-2.5 bg-crimson text-ivory text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-crimsondeep transition-colors shrink-0 self-start"
                      >
                        Apply Now
                      </button>
                    </div>

                    <p className="mt-5 text-sm text-ink/85 leading-relaxed">{role.overview}</p>

                    <div className="mt-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/60 mb-3">
                        Key Qualifications
                      </h4>
                      <ul className="space-y-2 text-sm text-slateink">
                        {role.qualifications.map((q) => (
                          <li key={q} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 bg-crimson mt-2 shrink-0" />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="application-form" className="bg-linen border-t border-ink/10 py-16 lg:py-24">
        <Reveal className="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-4xl font-semibold text-ink">
            Submit Your Application
          </h2>
          <p className="mt-3 text-base text-slateink">
            Ready to take the next step in your career? Complete your profile below or email your resume directly to{' '}
            <a href={`mailto:${SITE_INFO.email}`} className="text-crimson underline">
              {SITE_INFO.email}
            </a>
            .
          </p>

          {submitted ? (
            <div className="mt-8 bg-ivory border border-crimson/30 rounded-sm p-8 space-y-4">
              <div className="w-10 h-10 bg-crimson text-ivory flex items-center justify-center rounded-sm">
                <Check className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-display text-3xl font-semibold text-ink">
                Application Recorded for {selectedRole}
              </h3>
              <p className="text-sm text-slateink leading-relaxed">
                Thank you, {formData.firstName || 'Candidate'}. You can also forward your CV directly via email so our HR desk in Koyambedu receives your attachments immediately.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                    `Job Application: ${selectedRole} - ${formData.firstName} ${formData.lastName}`
                  )}&body=${encodeURIComponent(
                    `Position: ${selectedRole}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nCV URL: ${formData.cvUrl}\nLinkedIn: ${formData.linkedinUrl}\n\nStatement:\n${formData.statement}`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-crimson text-ivory text-xs font-semibold uppercase tracking-wider rounded-sm"
                >
                  <span>Open in Email Client</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-3 border border-ink/20 text-xs font-semibold uppercase tracking-wider rounded-sm text-ink"
                >
                  Edit Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 bg-ivory border border-ink/10 rounded-sm p-7 sm:p-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                    First Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                    Phone *
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                  Position *
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                >
                  {CAREERS.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title} ({r.location})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                    CV URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={formData.cvUrl}
                    onChange={(e) => setFormData({ ...formData, cvUrl: e.target.value })}
                    className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={formData.linkedinUrl}
                    onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                    className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
                  Why Do You Want This Position (300 words max) *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.statement}
                  onChange={(e) => setFormData({ ...formData, statement: e.target.value })}
                  className="w-full border border-ink/20 bg-ivory px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-crimson"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-crimson text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimsondeep transition-colors"
              >
                <span>Submit Application</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </div>
  );
};
