import { Link } from 'react-router-dom';
import { ArrowRight, Check, UtensilsCrossed, ShoppingBag, Building2, Briefcase, User, Handshake, Sparkles, LayoutGrid, Wand2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { BusinessAppWindow, RecordsCard, AiAssistCard, BankMatchCard } from '../components/ProductMockups';
import { OrganizeFlow, JourneyDiagram, ReportSpark } from '../components/EcosystemIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const APP_URL = 'https://app.minchihq.com/';

const problemSources = [
  'Sales', 'Purchases', 'Expenses', 'Payments', 'Bank transactions', 'Receipts and invoices', 'Daily operations',
];

const businessCapabilities = [
  'Record income and expenses',
  'Manage financial accounts',
  'Match bank transactions',
  'Organize supporting documents',
  'Understand financial reports',
  'Use AI to assist with processing',
];

const steps = [
  { step: '01', title: 'Record', body: 'Enter financial information manually or upload supporting documents.' },
  { step: '02', title: 'Organize', body: 'Keep records, accounts and documents structured in one place.' },
  { step: '03', title: 'Process', body: 'Use AI assistance and available matching tools to reduce manual work.' },
  { step: '04', title: 'Understand', body: 'Review reports and gain a clearer view of business finances.' },
];

const apps = [
  { name: 'Minchi Foods', body: 'Capture sales and menu activity as it happens.' },
  { name: 'Minchi Staff', body: 'Record shifts, roles and people information.' },
  { name: 'Minchi Stock', body: 'Track stock movements and levels.' },
  { name: 'Minchi Bills', body: 'Keep bills and supplier payments flowing into records.' },
  { name: 'Minchi Stays', body: 'Capture bookings and guest stays.' },
  { name: 'Minchi Events', body: 'Record events, bookings and functions.' },
];

const approaches = [
  {
    icon: Building2,
    title: 'Manage records yourself',
    body: 'Use Minchi Business to record, organize and understand your business finances — on your own terms.',
    active: true,
  },
  {
    icon: LayoutGrid,
    title: 'Extend with Apps and AI',
    body: 'Add optional Minchi Apps to capture operational information automatically, and let AI reduce manual work.',
  },
  {
    icon: Handshake,
    title: 'Access additional assistance',
    body: 'As the ecosystem grows, additional assistance and professional services will become available to customers.',
  },
];

const audiences = [
  { icon: Building2, label: 'Small and medium-sized businesses' },
  { icon: Sparkles, label: 'Growing businesses' },
  { icon: UtensilsCrossed, label: 'Hospitality and tourism businesses' },
  { icon: ShoppingBag, label: 'Retail and service businesses' },
  { icon: User, label: 'Individuals managing financial records' },
  { icon: Briefcase, label: 'Professionals who support businesses' },
];

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Business. Refreshed."
        description="Minchi Business brings your financial records, business information and intelligent tools together in one connected platform. Your business information, organized."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'MinchiHQ | Business. Refreshed.',
            '/',
            'Minchi Business brings your financial records, business information and intelligent tools together in one connected platform.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== Section 1 — Hero ===== */}
      <section className="relative pt-32 lg:pt-44 pb-20 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full opacity-[0.05] blur-3xl gradient-brand animate-gradient-shift" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="max-w-3xl">
              <Reveal>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.98] tracking-tightest text-navy-800">
                  Business. <span className="gradient-brand-text">Refreshed.</span>
                </h1>
              </Reveal>
              <Reveal delay={1}>
                <p className="mt-6 text-xl lg:text-2xl font-light text-navy-500 max-w-xl leading-relaxed">
                  Your business information, organized. Your decisions, clearer.
                </p>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-4 text-base text-navy-500 max-w-xl leading-relaxed">
                  Minchi brings your financial records, business information and intelligent tools together in one connected platform.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/business"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Explore Minchi Business
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white/70 px-7 py-4 text-sm font-semibold text-navy-800 backdrop-blur transition-all duration-300 hover:bg-white hover:border-navy-200 hover:gap-3"
                  >
                    Talk to Our Team
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="relative mt-10 lg:mt-0">
                <BusinessAppWindow />
                <div className="absolute -bottom-8 -left-4 hidden w-72 sm:block lg:-left-12">
                  <RecordsCard />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Section 2 — The Problem ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="max-w-3xl">
              <Reveal>
                <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Your business creates information every day. <span className="gradient-brand-text">Is it organized?</span>
                </h2>
              </Reveal>
              <Reveal delay={1}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Every business generates financial information — through sales, purchases, expenses, payments, bank transactions, receipts, invoices and daily operations. When it is scattered across documents, spreadsheets, applications and people's memories, it becomes difficult to keep a clear picture of the business.
                </p>
              </Reveal>
              <Reveal delay={2}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {problemSources.map((s) => (
                    <span key={s} className="rounded-full border border-navy-100 bg-white px-4 py-2 text-xs font-medium text-navy-600">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={3}>
                <p className="mt-8 text-lg font-medium text-navy-700 leading-relaxed max-w-2xl">
                  Minchi Business is the central place to organize this information — so you always have a clear picture of your business.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <OrganizeFlow className="w-full" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Section 3 — Introducing Minchi Business ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi Business</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  One place for your business records.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {businessCapabilities.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-sm text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={3}>
                <p className="mt-8 text-sm text-navy-500 leading-relaxed max-w-lg">
                  Minchi Business works on its own — start with manual recordkeeping and document uploads, and add more when your business needs it.
                </p>
              </Reveal>
              <Reveal delay={4}>
                <Link
                  to="/business"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Explore Minchi Business
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="relative">
                <BankMatchCard />
                <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.2)]">
                  <p className="text-xs font-semibold text-navy-800">Monthly report</p>
                  <ReportSpark className="mt-3 w-full" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Section 4 — How It Works ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">How it works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                From daily information to clear understanding.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full bg-navy-800 px-6 py-8">
                  <span className="font-display text-sm font-bold gradient-brand-text">{s.step}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <JourneyDiagram className="mx-auto mt-14 w-full max-w-3xl" />
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-navy-200">
              You stay in control of your information. Every record can be reviewed and corrected — and organized records help you prepare information for accounting, taxation, reporting and other business requirements.
            </p>
            <Link
              to="/how-it-works"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
            >
              See the full journey
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== Section 5 — Minchi Apps ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi Apps</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Your operations. Connected when you need them.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Start with Minchi Business. Add the applications that make sense for your operations.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((a, i) => (
              <Reveal key={a.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50">
                    <LayoutGrid className="h-4 w-4 text-navy-800" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{a.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-navy-100 bg-white px-8 py-8 sm:flex-row sm:items-center">
              <p className="max-w-xl text-sm leading-relaxed text-navy-500">
                Minchi Apps are optional. Applications capture operational information and connect it with Minchi Business where supported. Implementation, training, support and application subscription fees may apply depending on requirements.
              </p>
              <Link
                to="/apps"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-navy-200 px-7 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3 hover:bg-navy-50"
              >
                Explore Minchi Apps
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Section 6 — Minchi AI ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <AiAssistCard />
                <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.2)]">
                  <p className="text-xs font-semibold text-navy-800">Insight</p>
                  <p className="mt-1 text-[11px] text-navy-400">Expenses trending 8% lower this quarter</p>
                  <ReportSpark className="mt-3 w-full" />
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi AI</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  More clarity. Less manual work.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Minchi AI helps extract information from documents, prepare records, suggest matches and provide useful insights — part of the Minchi experience, not a separate product to buy.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <Link
                  to="/ai"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  <Wand2 className="h-4 w-4" />
                  Discover Minchi AI
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 7 — A Flexible Way to Work ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">A flexible way to work</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Choose how much you manage yourself.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {approaches.map((a, i) => (
              <Reveal key={a.title} delay={(i + 1) as 1 | 2 | 3}>
                <div
                  className={`h-full rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1 ${
                    a.active
                      ? 'bg-navy-800 shadow-[0_24px_60px_-20px_rgba(21,22,42,0.35)]'
                      : 'bg-white border border-navy-100 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]'
                  }`}
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                      a.active ? 'bg-white/10' : 'bg-navy-50'
                    }`}
                  >
                    <a.icon className={`h-5 w-5 ${a.active ? 'text-white' : 'text-navy-800'}`} />
                  </span>
                  <h3 className={`mt-6 font-display text-xl font-semibold ${a.active ? 'text-white' : 'text-navy-800'}`}>
                    {a.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${a.active ? 'text-navy-200' : 'text-navy-500'}`}>
                    {a.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 8 — Who We Serve ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who we serve</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built for businesses that value clarity.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((s, i) => (
              <Reveal key={s.label} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <Link
                  to="/serve"
                  className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-4 transition-all duration-300 hover:border-navy-200 hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.15)]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <s.icon className="h-4 w-4 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <span className="text-sm font-medium text-navy-700">{s.label}</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={2}>
            <Link
              to="/serve"
              className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
            >
              See who we serve
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== Section 9 — Final CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Bring your business information together.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Start building a clearer picture of your business with Minchi.
            </p>
          </Reveal>
          <Reveal delay={2}>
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
