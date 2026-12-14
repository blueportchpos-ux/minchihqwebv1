import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileText, ScanText, Tags, Link2, LineChart, FileSearch, MessageSquareText } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { AiAssistCard, BankMatchCard } from '../components/ProductMockups';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const APP_URL = 'https://app.minchihq.com/';

const capabilities = [
  { icon: FileText, title: 'Document understanding', body: 'Minchi AI reads uploaded receipts, invoices and statements so the details do not have to be typed by hand.' },
  { icon: ScanText, title: 'Information extraction', body: 'Dates, amounts, suppliers and reference numbers are pulled out of documents and prepared as records.' },
  { icon: Tags, title: 'Transaction classification', body: 'Records are suggested into the right categories and accounts, based on how your business is organized.' },
  { icon: Link2, title: 'Suggested matching', body: 'Bank transactions and records are matched where they line up — and flagged for review where they do not.' },
  { icon: LineChart, title: 'Financial insights', body: 'Organized records become useful observations about income, expenses and account activity.' },
  { icon: FileSearch, title: 'Report interpretation', body: 'Reports come with plain-language explanations, so you can read them without an accounting background.' },
  { icon: MessageSquareText, title: 'Natural-language assistance', body: 'Ask questions about your own records in everyday language and get grounded answers.' },
];

export default function AI() {
  return (
    <>
      <Seo
        title="Minchi AI | Intelligent Support for Organized Records"
        description="Minchi AI helps extract information from documents, prepare records, suggest matches and interpret reports — built into the Minchi ecosystem, with you in control."
        path="/ai"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi AI | Intelligent Support for Organized Records',
            '/ai',
            'Minchi AI helps extract information, prepare records, suggest matches and interpret reports.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi AI', path: '/ai' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Minchi AI"
        title={<>More clarity. <span className="gradient-brand-text">Less manual work.</span></>}
        subtitle="Minchi AI supports the Minchi ecosystem — reading documents, preparing records, suggesting matches and explaining reports. It helps you and our team work faster, while judgment stays with people."
      >
        <div className="space-y-6">
          <AiAssistCard />
          <BankMatchCard />
        </div>
      </PageHero>

      {/* AI within the experience */}
      <section className="relative pb-8">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-3xl lg:text-4xl font-bold leading-[1.1] tracking-tightest text-navy-800">
              Part of the experience. Not a separate product.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-5 text-lg text-navy-500 leading-relaxed">
              Minchi AI is built into Minchi Business — there is nothing extra to purchase to benefit from it. It reduces typing, speeds up matching and makes reports easier to read. It does not replace accountants, auditors or other qualified professionals, and it does not act without your review.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What Minchi AI does</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Careful help with the detailed work.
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

      {/* Human in the loop */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Honest about AI</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                You review. You approve. You stay in control.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                AI-assisted processing is exactly that — assisted. Every suggestion can be accepted, corrected or rejected, and records the AI cannot confidently handle are flagged for review. Your records reflect decisions you made, not decisions a machine made silently.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <ul className="mt-8 space-y-3">
                {[
                  'AI prepares records — you approve them',
                  'Uncertain matches are flagged, never guessed silently',
                  'Review and correction tools are always available',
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

      {/* Final CTA */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              See AI-assisted recordkeeping in action.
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
