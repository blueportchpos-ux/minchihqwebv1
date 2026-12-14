import { Link } from 'react-router-dom';
import { ArrowRight, Check, LayoutGrid, Wand2, Lock, FileCheck, Stamp, ClipboardCheck, Scale, MessageSquareText } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { AiAnswerCard, RecordsCard, BankMatchCard } from '../components/ProductMockups';
import { OrganizeFlow, ReportSpark } from '../components/EcosystemIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const APP_URL = 'https://app.minchihq.com/';

const outcomes = [
  { icon: Lock, title: 'Organized', body: 'Every sale, bill and receipt has one right place — captured once, never lost in drawers or spreadsheets.' },
  { icon: FileCheck, title: 'Structured', body: 'Records follow a consistent shape: right account, right category, right document attached.' },
  { icon: ClipboardCheck, title: 'Verified', body: 'Bank transactions are matched against records, and anything uncertain is flagged — never silently guessed.' },
  { icon: Stamp, title: 'Approved', body: 'You review and approve every entry. Your records only contain decisions you made.' },
  { icon: Scale, title: 'Audit-ready', body: 'Organized records help you prepare information for accounting, taxation, reporting and other business requirements.' },
  { icon: Wand2, title: 'Accurate', body: 'AI-assisted processing and review tools keep the detail clean — so the numbers you read are numbers you can trust.' },
];

const dashboards = [
  { label: 'Income & expense reports', body: 'See where money comes from and where it goes, month by month.' },
  { label: 'Account activity', body: 'Bank, cash and other accounts — balances that reflect real activity.' },
  { label: 'Matching status', body: 'At a glance: what is matched, what needs review, what is outstanding.' },
  { label: 'AI insights', body: 'Plain-language observations and answers, traced back to your records.' },
];

const trustChain = [
  { step: '01', title: 'Captured', body: 'Information enters once — typed, uploaded or captured by an optional app.' },
  { step: '02', title: 'Processed', body: 'Minchi AI prepares and suggests; nothing enters your records silently.' },
  { step: '03', title: 'Verified & approved', body: 'You review matches and approve records. Corrections take seconds.' },
  { step: '04', title: 'Trusted', body: 'Reports and dashboards built only from approved records — ready for decisions, and for Minchi AI to answer from.' },
];

const apps = [
  'Minchi Foods', 'Minchi Staff', 'Minchi Stock', 'Minchi Bills', 'Minchi Stays', 'Minchi Events',
];

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Business. Refreshed."
        description="Minchi Business turns scattered business information into organized, verified, approved and audit-ready records — with dashboards you can trust and Minchi AI to answer your questions."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'MinchiHQ | Business. Refreshed.',
            '/',
            'Minchi Business turns scattered business information into organized, verified, approved and audit-ready records.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== Hero ===== */}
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
                  Organized, verified, approved and audit-ready. The outcome your business information deserves.
                </p>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-4 text-base text-navy-500 max-w-xl leading-relaxed">
                  Minchi Business brings your records together, keeps them trustworthy, and answers back — with dashboards you can rely on and Minchi AI that answers for all of it.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-9 flex flex-col sm:flex-row gap-4">
                  <a
                    href={APP_URL}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Access Minchi Business
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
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
                <AiAnswerCard />
                <div className="mt-6">
                  <RecordsCard />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== The outcome ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The outcome</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Not another dashboard. <span className="gradient-brand-text">A record you can stand on.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Tools that only display information still leave the hard work to you. Minchi Business is built for the outcome underneath every good dashboard — information that is organized, structured, verified, approved, audit-ready and accurate.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((o, i) => (
              <Reveal key={o.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                    <o.icon className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{o.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== How information earns trust ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">From scattered to trusted</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                How information earns your trust.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <OrganizeFlow className="mx-auto mt-10 w-full max-w-3xl" />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-2 lg:grid-cols-4">
            {trustChain.map((s, i) => (
              <Reveal key={s.step} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full bg-white px-6 py-8">
                  <span className="font-display text-sm font-bold gradient-brand-text">{s.step}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-navy-800">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={2}>
            <p className="mt-8 max-w-2xl text-sm text-navy-500 leading-relaxed">
              You stay in control at every step — every record can be reviewed and corrected. Trust is the point: reports and dashboards only mean something when the records behind them are sound.
            </p>
            <Link
              to="/how-it-works"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
            >
              See the full journey
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== Dashboards & reports ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Reports & dashboards</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Numbers you can read. Answers you can check.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {dashboards.map((d) => (
                    <div key={d.label} className="rounded-2xl border border-navy-100 bg-white px-5 py-4">
                      <p className="text-sm font-semibold text-navy-800">{d.label}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-navy-500">{d.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl border border-navy-100 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.15)]">
                <p className="text-xs font-semibold text-navy-800">Quarterly income trend</p>
                <ReportSpark className="mt-4 w-full" />
                <div className="mt-6 border-t border-navy-100 pt-5">
                  <div className="flex items-center gap-2">
                    <MessageSquareText className="h-4 w-4 text-brand-orange" />
                    <p className="text-xs font-semibold text-navy-800">Ask Minchi AI</p>
                  </div>
                  <p className="mt-3 rounded-xl bg-navy-50/70 px-4 py-3 text-[11px] leading-relaxed text-navy-600">
                    "How did Q3 compare to Q2?" — answered from <span className="font-semibold text-navy-800">approved records only</span>, with every figure traceable to the entries behind it.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Verified matching ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <BankMatchCard />
            </Reveal>
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Verified, not assumed</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Every figure has a trail.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Bank statements are matched against your records. AI suggests, you approve — and anything uncertain is flagged for review rather than guessed. That is what makes the numbers audit-ready.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <Link
                  to="/business"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Explore Minchi Business
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Optional apps ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi Apps — optional</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Capture at the source, when you need it.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Start with Minchi Business on its own. Add optional apps to capture operational information automatically — it flows straight into the same organized, verified records.
              </p>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <div className="mt-10 flex flex-wrap gap-3">
              {apps.map((a) => (
                <span key={a} className="rounded-full border border-navy-100 bg-white px-5 py-2.5 text-sm font-medium text-navy-700">
                  {a}
                </span>
              ))}
            </div>
            <Link
              to="/apps"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
            >
              <LayoutGrid className="h-4 w-4" />
              Explore Minchi Apps
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Give your business information a foundation you trust.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Organized, structured, verified, approved, audit-ready and accurate — with Minchi AI to answer for all of it.
            </p>
          </Reveal>
          <Reveal delay={2}>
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
