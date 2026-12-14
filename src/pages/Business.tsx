import { Link } from 'react-router-dom';
import { ArrowRight, Check, Building2, Users, Wand2, FileText, Landmark, BarChart3, RefreshCw, LayoutGrid } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { BusinessAppWindow, RecordsCard, AiAssistCard, BankMatchCard } from '../components/ProductMockups';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const APP_URL = 'https://app.minchihq.com/';

const capabilities = [
  { icon: Building2, title: 'Financial records', body: 'Record income, expenses and transfers with the detail your business needs — organized in one place.' },
  { icon: Landmark, title: 'Financial accounts', body: 'Keep your bank, cash and other accounts organized, with balances that reflect your real activity.' },
  { icon: RefreshCw, title: 'Bank statement matching', body: 'Upload bank statements and match transactions against your records — with AI-suggested matches you approve.' },
  { icon: FileText, title: 'Supporting documents', body: 'Attach receipts, invoices and other documents to records, so everything is there when you need it.' },
  { icon: BarChart3, title: 'Reports and insights', body: 'Review income, expenses and account activity through clear reports built from your records.' },
  { icon: Wand2, title: 'AI assistance', body: 'Let AI extract information, prepare records and suggest classifications — with you always in control of what is accepted.' },
];

const audiences = [
  'Small and medium-sized businesses',
  'Growing businesses',
  'Hospitality and tourism businesses',
  'Retail and service businesses',
  'Individuals managing financial records',
];

const journey = [
  { step: '01', title: 'Create your account', body: 'Sign up for Minchi Business and set up your business or personal profile.' },
  { step: '02', title: 'Add financial accounts', body: 'Add the bank, cash and other accounts your business uses.' },
  { step: '03', title: 'Start recording', body: 'Record income, expenses and transfers — or upload documents and let AI prepare records for you.' },
  { step: '04', title: 'Review and understand', body: 'Match bank transactions, review records and understand your finances through reports.' },
];

export default function Business() {
  return (
    <>
      <Seo
        title="Minchi Business | Your Business Information, Organized"
        description="Record income and expenses, manage financial accounts, match bank transactions, organize documents and understand reports — all in one place. Minchi Business works on its own, with AI assistance built in."
        path="/business"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Business | Your Business Information, Organized',
            '/business',
            'Record income and expenses, manage financial accounts, match bank transactions and understand reports in one place.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi Business', path: '/business' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Minchi Business"
        title={<>Your business information, <span className="gradient-brand-text">organized.</span></>}
        subtitle="Record, organize and understand your business finances in one place. Minchi Business is the recordkeeping platform at the center of the Minchi ecosystem."
      >
        <div className="relative">
          <BusinessAppWindow />
        </div>
      </PageHero>

      {/* Intro + who it is for */}
      <section className="relative pb-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl lg:text-4xl font-bold leading-[1.1] tracking-tightest text-navy-800">
                  Independently useful. From day one.
                </h2>
                <p className="mt-5 text-lg text-navy-500 leading-relaxed">
                  Minchi Business does not depend on apps, services or anything else to be useful. Start with manual recordkeeping and document uploads — everything works from the moment you create an account.
                </p>
                <p className="mt-4 text-base text-navy-500 leading-relaxed">
                  Organized records help you prepare information for accounting, taxation, reporting and other business requirements — with you in control of every entry.
                </p>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="rounded-3xl border border-navy-100 bg-white p-8">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-brand-orange" />
                  <h3 className="font-display text-lg font-semibold text-navy-800">Who it is for</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {audiences.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-sm text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/serve"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
                >
                  See who we serve
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What Minchi Business does</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Everything your records need. Nothing they don't.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50">
                    <c.icon className="h-5 w-5 text-navy-800" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Records and matching in practice */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <BankMatchCard />
                <div className="mt-6">
                  <RecordsCard />
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Records you can rely on</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Matched, reviewed and ready.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Upload a bank statement and Minchi Business suggests matches between transactions and your records. Accept a suggestion, correct it or mark it for review — the choice is always yours.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {[
                    'AI-assisted extraction from receipts and invoices',
                    'Suggested transaction matches you approve or correct',
                    'Supporting documents attached to the right records',
                    'A clear review flow for incomplete or mismatched entries',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* AI assistance */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">AI assistance</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Help with the busywork. Judgment stays with you.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Minchi AI is built into Minchi Business. It reads uploaded documents, prepares records, suggests classifications and flags anything it is unsure about — so your time goes to reviewing, not typing.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <Link
                  to="/ai"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
                >
                  Discover Minchi AI
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <AiAssistCard />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Optional apps */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Optional Minchi Apps</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Add apps only when your operations need them.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Businesses that want operational information captured automatically can add Minchi Apps — Foods, Staff, Stock, Bills, Stays and Events. Relevant information flows into Minchi Business through supported integrations.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <p className="mt-4 text-sm text-navy-500 leading-relaxed">
                  Apps are optional. Minchi Business works fully without them.
                </p>
              </Reveal>
              <Reveal delay={4}>
                <Link
                  to="/apps"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full border border-navy-200 px-7 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3 hover:bg-navy-50"
                >
                  <LayoutGrid className="h-4 w-4" />
                  Explore Minchi Apps
                </Link>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="grid gap-4 sm:grid-cols-2">
                {['Minchi Foods', 'Minchi Staff', 'Minchi Stock', 'Minchi Bills', 'Minchi Stays', 'Minchi Events'].map((name) => (
                  <div key={name} className="rounded-2xl border border-navy-100 bg-white px-5 py-4 text-sm font-medium text-navy-700">
                    {name}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Getting started */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Getting started</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Start in four steps.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((s, i) => (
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
            <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-800 px-8 py-8 sm:flex-row">
              <p className="max-w-xl text-center font-display text-xl font-semibold text-white sm:text-left">
                Ready to see your business information organized?
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={APP_URL}
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
                >
                  Access Minchi Business
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <Link
                  to="/contact"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
