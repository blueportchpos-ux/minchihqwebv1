import { Link } from 'react-router-dom';
import { ArrowRight, Check, BadgeCheck, Hourglass, Handshake } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const forProfessionals = [
  'Connect with Minchi Business users seeking support',
  'Work from organized, reliable records',
  'Set your own charges and submit estimates through the platform',
  'Provide services within your qualifications and legal authorization',
];

const forBusinesses = [
  'Find professionals for accounting, bookkeeping, tax and reporting support',
  'Receive estimates before any work begins',
  'Keep all records and professional work in one connected place',
];

export default function Pro() {
  return (
    <>
      <Seo
        title="Minchi Pro | A Professional Network, Coming to the Minchi Ecosystem"
        description="Minchi Pro will connect Minchi Business users with accounting, bookkeeping, tax and advisory professionals. Planned as the next step of the Minchi ecosystem."
        path="/pro"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Pro | A Professional Network, Coming to the Minchi Ecosystem',
            '/pro',
            'Minchi Pro will connect Minchi Business users with trusted professionals.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi Pro', path: '/pro' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Minchi Pro — coming soon"
        title={<>Professional expertise, <span className="gradient-brand-text">on the way.</span></>}
        subtitle="Minchi Pro will connect Minchi Business users with professionals who provide accounting, bookkeeping, tax, reporting, compliance-related and advisory services — within their qualifications and legal authorization. It is planned for a later stage of the ecosystem."
      />

      {/* What it will be */}
      <section className="relative pb-8">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-3xl lg:text-4xl font-bold leading-[1.1] tracking-tightest text-navy-800">
              An upcoming ecosystem capability.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-5 text-lg text-navy-500 leading-relaxed">
              Minchi Pro will be introduced when there are enough active Minchi Businesses and enough professional-service demand to make the network genuinely valuable for both sides. It is not available yet — we are sharing the direction early so you can see where the ecosystem is heading.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Two sides */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50">
                  <BadgeCheck className="h-5 w-5 text-navy-800" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-navy-800">For professionals</h3>
                <ul className="mt-6 space-y-3">
                  {forProfessionals.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50">
                  <Handshake className="h-5 w-5 text-navy-800" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-navy-800">For businesses</h3>
                <ul className="mt-6 space-y-3">
                  {forBusinesses.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Availability */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Availability</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Introduced when the time is right.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  In the meantime, Minchi Business gives you everything you need to keep organized records — the foundation that will make professional collaboration effortless when Minchi Pro arrives.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/business"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Explore Minchi Business
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white px-7 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3 hover:border-navy-200"
                  >
                    Register Your Interest
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <Hourglass className="h-6 w-6 text-brand-orange" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">In the meantime</h3>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    If you are a professional who would like to join the network when it opens, or a business that wants professional support through Minchi, tell us — early interest shapes how we build Minchi Pro.
                  </p>
                  <p className="mt-6 font-display text-xl font-semibold tracking-tightest text-white">
                    Business. <span className="gradient-brand-text">Refreshed.</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
