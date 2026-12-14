import { Link } from 'react-router-dom';
import { ArrowRight, Check, UtensilsCrossed, Users, Package, FileText, BedDouble, CalendarDays } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const APP_URL = 'https://app.minchihq.com/';

const apps = [
  {
    icon: UtensilsCrossed,
    name: 'Minchi Foods',
    tagline: 'For food and beverage operations',
    body: 'Captures sales, menu items and food-and-beverage activity as it happens — so every sale becomes a record without anyone re-typing it.',
    capture: 'Sales activity, menu items, orders',
  },
  {
    icon: Users,
    name: 'Minchi Staff',
    tagline: 'For people and shifts',
    body: 'Records shifts, roles and staff information — keeping people-related operational information connected to your business records.',
    capture: 'Shifts, roles, staff records',
  },
  {
    icon: Package,
    name: 'Minchi Stock',
    tagline: 'For inventory and supplies',
    body: 'Tracks stock movements and levels — purchases, usage and remaining stock — feeding purchasing information into your records.',
    capture: 'Stock movements, levels, purchases',
  },
  {
    icon: FileText,
    name: 'Minchi Bills',
    tagline: 'For bills and suppliers',
    body: 'Keeps bills and supplier payments flowing into Minchi Business, so payables are organized instead of piled in a drawer.',
    capture: 'Bills, supplier payments',
  },
  {
    icon: BedDouble,
    name: 'Minchi Stays',
    tagline: 'For hospitality and stays',
    body: 'Captures bookings, guest stays and accommodation activity — connecting daily hospitality operations with your financial records.',
    capture: 'Bookings, guest stays',
  },
  {
    icon: CalendarDays,
    name: 'Minchi Events',
    tagline: 'For events and functions',
    body: 'Records events, functions and bookings — so event-based business activity is captured and connected to your records.',
    capture: 'Events, functions, bookings',
  },
];

export default function Apps() {
  return (
    <>
      <Seo
        title="Minchi Apps | Optional Applications for Daily Operations"
        description="Minchi Apps — Foods, Staff, Stock, Bills, Stays and Events — capture operational information as business happens and connect it with Minchi Business. Optional, and never required."
        path="/apps"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Apps | Optional Applications for Daily Operations',
            '/apps',
            'Minchi Apps capture operational information as business happens and connect it with Minchi Business.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi Apps', path: '/apps' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Minchi Apps"
        title={<>Your operations. <span className="gradient-brand-text">Connected when you need them.</span></>}
        subtitle="Minchi Apps capture operational information when business activities happen — and connect it with Minchi Business where supported. They are optional: start with Minchi Business and add applications as your business needs them."
      >
        <div className="rounded-3xl border border-navy-100 bg-white p-8 shadow-[0_40px_80px_-32px_rgba(21,22,42,0.2)]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {apps.map((a) => (
              <div key={a.name} className="flex items-center gap-2.5 rounded-2xl border border-navy-100 px-4 py-3.5">
                <a.icon className="h-4 w-4 shrink-0 text-brand-orange" />
                <span className="text-xs font-semibold text-navy-800">{a.name.replace('Minchi ', '')}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-navy-400">Six applications. One platform. Always optional.</p>
        </div>
      </PageHero>

      {/* How apps relate to Minchi Business */}
      <section className="relative pb-8">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-3xl lg:text-4xl font-bold leading-[1.1] tracking-tightest text-navy-800">
              Apps extend the platform. They never gate it.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-5 text-lg text-navy-500 leading-relaxed">
              Minchi Business works fully on its own — manual recording and document uploads are enough to build organized records. When you want operational information captured automatically at the source, a Minchi App can do that work and pass relevant information into Minchi Business through supported integrations.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {['App captures the activity', 'Information flows to Minchi Business', 'Your records stay organized'].map((s, i) => (
                <span key={s} className="inline-flex items-center gap-2">
                  <span className="rounded-full border border-navy-100 bg-white px-4 py-2 text-xs font-medium text-navy-600">{s}</span>
                  {i < 2 && <ArrowRight className="h-3.5 w-3.5 text-navy-300" />}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* The six apps */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The applications</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                One for every part of daily operations.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((a, i) => (
              <Reveal key={a.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="flex h-full flex-col rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                    <a.icon className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{a.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">{a.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{a.body}</p>
                  <p className="mt-4 text-xs font-medium text-navy-400">Captures: {a.capture}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Good to know</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                What to expect with Apps.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              'Apps are optional — Minchi Business works without them.',
              'Implementation, training and support may apply depending on requirements.',
              'Application subscription fees may apply per app, based on your needs.',
            ].map((item, i) => (
              <Reveal key={item} delay={(i + 1) as 1 | 2 | 3}>
                <div className="flex items-start gap-3 rounded-2xl bg-white border border-navy-100 px-6 py-5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                    <Check className="h-3 w-3 text-navy-800" />
                  </span>
                  <span className="text-sm text-navy-700">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Start with the platform. Add apps when it makes sense.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={APP_URL}
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Access Minchi Business
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Talk to Minchi
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
