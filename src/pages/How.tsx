import { Link } from 'react-router-dom';
import { ArrowRight, Check, UserPlus, Building2, Landmark, PencilLine, FileUp, RefreshCw, BarChart3, LayoutGrid } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';
import { JourneyDiagram } from '../components/EcosystemIllustrations';

const APP_URL = 'https://app.minchihq.com/';

const steps = [
  { icon: UserPlus, step: '01', title: 'Create a Minchi Business account', body: 'Sign up at app.minchihq.com. Your account gives you the full recordkeeping platform — nothing else is required to begin.' },
  { icon: Building2, step: '02', title: 'Set up your profile', body: 'Set up a business profile, or a personal one if you are organizing your own financial records.' },
  { icon: Landmark, step: '03', title: 'Add financial accounts', body: 'Add the bank, cash and other accounts your business uses, so every transaction has a home.' },
  { icon: PencilLine, step: '04', title: 'Start recording', body: 'Record income, expenses and transfers as they happen — manually, at whatever level of detail suits you.' },
  { icon: FileUp, step: '05', title: 'Upload supporting documents', body: 'Attach receipts, invoices and statements to your records. Minchi AI can extract the details for you to review.' },
  { icon: RefreshCw, step: '06', title: 'Match bank transactions', body: 'Upload bank statements and match transactions against your records, accepting or correcting AI-suggested matches.' },
  { icon: BarChart3, step: '07', title: 'Review records and reports', body: 'Review and correct your records, then read reports that show a clearer picture of your business finances.' },
  { icon: LayoutGrid, step: '08', title: 'Add optional apps when needed', body: 'If you want operational information captured automatically, add Minchi Apps — Foods, Staff, Stock, Bills, Stays or Events.' },
];

export default function How() {
  return (
    <>
      <Seo
        title="How It Works | The Minchi Business Journey"
        description="From creating an account to reviewing reports — see how Minchi Business helps you record, organize and understand your business finances, with optional apps when needed."
        path="/how-it-works"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'How It Works | The Minchi Business Journey',
            '/how-it-works',
            'See how Minchi Business helps you record, organize and understand your business finances.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'How It Works', path: '/how-it-works' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="How it works"
        title={<>From first record to clear picture.</>}
        subtitle="The Minchi journey is simple: you manage your own records in Minchi Business, with AI assistance built in and optional apps when your operations call for them."
      >
        <JourneyDiagram className="w-full" />
      </PageHero>

      {/* The eight-step journey */}
      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="flex h-full flex-col rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50">
                      <s.icon className="h-5 w-5 text-navy-800" />
                    </span>
                    <span className="font-display text-sm font-bold gradient-brand-text">{s.step}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-navy-800">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* You stay in control */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">You stay in control</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Your records. Your decisions.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Minchi is built so you can manage your records yourself. AI prepares and suggests — you review and approve. Organized records help you prepare information for accounting, taxation, reporting and other business requirements.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <ul className="mt-8 space-y-3">
                {[
                  'Review and correct any record at any time',
                  'Accept or reject every AI suggestion',
                  'Decide if and when to add apps or services',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-navy-700">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white">
                      <Check className="h-3 w-3 text-navy-800" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What comes next */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Looking ahead</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                More ways to work with Minchi, over time.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Beyond the platform you manage yourself, additional assistance and professional services are planned as the ecosystem grows. They will be introduced when they can genuinely help — and they will always be optional additions, never requirements.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href={APP_URL}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Access Minchi Business
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white px-7 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3 hover:border-navy-200"
                >
                  Talk to Minchi
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
