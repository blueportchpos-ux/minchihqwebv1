import { Link } from 'react-router-dom';
import { ArrowRight, Building2, UtensilsCrossed, ShoppingBag, Sparkles, User, Briefcase, Check } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const APP_URL = 'https://app.minchihq.com/';

const segments = [
  {
    icon: Building2,
    title: 'Small and medium-sized businesses',
    body: 'When bookkeeping is one of many jobs, Minchi Business keeps records organized without demanding a bookkeeper\'s attention — record income, expenses and documents as they happen.',
    points: ['Simple income and expense recording', 'Documents attached to records', 'Reports ready when needed'],
  },
  {
    icon: Sparkles,
    title: 'Growing businesses',
    body: 'Growth multiplies transactions, accounts and documents. Minchi Business scales with you — more accounts, bank matching and AI-assisted processing as volume rises.',
    points: ['Multi-account management', 'Bank statement matching', 'AI-assisted record preparation'],
  },
  {
    icon: UtensilsCrossed,
    title: 'Hospitality and tourism',
    body: 'Hotels, guesthouses and tour operators work across bookings, suppliers and seasonal cash flow. Minchi keeps the financial side organized so the guest side gets the attention.',
    points: ['Stay and booking records', 'Seasonal reporting', 'Optional Minchi Stays app'],
  },
  {
    icon: ShoppingBag,
    title: 'Retail and service businesses',
    body: 'Shops, cafés and service providers deal in daily sales, purchases and bills. Record them once, keep them organized, and understand the numbers behind the counter.',
    points: ['Daily sales and purchases', 'Bills and supplier records', 'Optional Minchi Foods, Stock and Bills apps'],
  },
  {
    icon: User,
    title: 'Individuals',
    body: 'Freelancers and individuals managing financial records get the same platform — organize income, expenses and documents in one place without running a formal business.',
    points: ['Personal financial records', 'Document organization', 'Simple reports'],
  },
  {
    icon: Briefcase,
    title: 'Professionals who support businesses',
    body: 'Accountants, bookkeepers and advisors work best from organized records. As the ecosystem grows, Minchi Pro will connect professionals with Minchi Business users seeking services.',
    points: ['Work from organized records', 'Join the future Minchi Pro network', 'Set your own charges and estimates'],
  },
];

export default function Serve() {
  return (
    <>
      <Seo
        title="Who We Serve | Businesses and Professionals"
        description="Minchi serves small and medium businesses, growing companies, hospitality and tourism, retail and service businesses, individuals, and the professionals who support them."
        path="/serve"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Who We Serve | Businesses and Professionals',
            '/serve',
            'Minchi serves businesses of many shapes and the professionals who support them.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Who We Serve', path: '/serve' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Who we serve"
        title={<>Built for people who take their business seriously.</>}
        subtitle="Minchi supports thoughtful businesses of many shapes and sizes — and the professionals who serve them — with organized business information at the center."
      />

      {/* Segments */}
      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {segments.map((s, i) => (
              <Reveal key={s.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="flex h-full flex-col rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                    <s.icon className="h-5 w-5 text-white" />
                  </span>
                  <h2 className="mt-6 font-display text-xl font-semibold text-navy-800">{s.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{s.body}</p>
                  <ul className="mt-5 space-y-2 border-t border-navy-100 pt-5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-xs text-navy-600">
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-navy-50">
                          <Check className="h-2.5 w-2.5 text-navy-800" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Considered approach */}
      <section id="professionals" className="relative py-24 lg:py-32 bg-navy-50/40 scroll-mt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div className="max-w-3xl">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">For professionals</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Work from records you can rely on.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Accountants, bookkeepers and advisors do their best work from organized records. As the ecosystem grows, Minchi Pro will connect professionals with Minchi Business users seeking accounting, bookkeeping, tax, reporting and advisory support — with professionals setting their own charges and submitting estimates through the platform.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <Link
                  to="/pro"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Learn about Minchi Pro
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl border border-navy-100 bg-white p-8">
                <h3 className="font-display text-lg font-semibold text-navy-800">A considered approach to every business.</h3>
                <p className="mt-4 text-sm leading-relaxed text-navy-500">
                  We focus on doing right by the businesses we serve — quality service, careful handling of information and honest guidance about what Minchi can and cannot do yet. That means growing deliberately, introducing new services only when they are ready, and treating every customer's records with the care we would want for our own.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Whatever your business, organized records help.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={APP_URL}
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Explore Minchi Business
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
