import { ArrowRight } from 'lucide-react';
import headshotImg from '../assets/headshot.jpg';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const DISTRICT_METRICS = [
  {
    value: '6,872',
    label: 'Students',
    detail:
      'Pre-K–12 enrollment across 11 schools and 3 programs (1,036 full-time / 647 certified staff)',
  },
  {
    value: '89.20%',
    label: 'Graduation Rate',
    detail: 'Exceeding the 88.5% state average',
  },
  {
    value: '80.9%',
    label: 'End of Pathway Proficiency',
    detail: 'System all-time high; 1057 SAT (state: 1055); 61 AP Scholars',
  },
  {
    value: '$13,928',
    label: 'Per Student',
    detail:
      'FY26 budget (only 33 of 180 Georgia systems spend less per student)',
  },
];

const QUICK_LINKS: {
  title: string;
  description: string;
  target: PageId;
  cta: string;
}[] = [
  {
    title: '5-Year Strategic Plan',
    description:
      'A 5-year framework (FY27–FY31) grounded in stability and growth to position Tift County Schools as a school system of choice in South Georgia, featuring the proposed Blue Devil Innovation Academy.',
    target: 'vision-plan',
    cta: 'Explore Vision & Plan',
  },
  {
    title: 'AI in Instruction & Testing',
    description:
      'Required 12-minute video statement, presentation slide deck, and proof points from Tift County’s AI pilots and case study.',
    target: 'ai-education',
    cta: 'View AI Statement & Pilots',
  },
  {
    title: 'Credentials & Application Packet',
    description:
      'Complete CV, Tier I & Tier II Educational Leadership certifications, recent presentations, grants, and application checklist.',
    target: 'credentials',
    cta: 'Review Credentials',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#DCD8CF] bg-[#0F2537] text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-amber-200">
              Collaborate, Learn, Achieve
            </p>
            <h1 className="font-serif-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Donald F. Gilman, PhD
            </h1>
            <p className="mt-3 text-lg text-slate-200 sm:text-xl">
              Candidate for Superintendent of Schools, Tift County Schools
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('vision-plan')}
                className="inline-flex items-center gap-2 bg-amber-400 px-5 py-2.5 text-sm font-semibold text-[#0F2537] transition-colors hover:bg-amber-300"
              >
                View 5-Year Plan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ai-education')}
                className="inline-flex items-center border border-white/35 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Watch AI Video Statement
              </button>
              <button
                type="button"
                onClick={() => onNavigate('credentials')}
                className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-slate-200 underline decoration-slate-500 underline-offset-4 transition-colors hover:text-white"
              >
                View CV &amp; Credentials
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 border border-[#DCD8CF] bg-white p-6 sm:p-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <figure className="mx-auto max-w-xs">
              <div className="aspect-[4/5] overflow-hidden border border-[#DCD8CF] bg-[#F7F5F0]">
                <img
                  src={headshotImg}
                  alt="Donald F. Gilman, PhD"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-stone-500">
                Donald F. Gilman, PhD
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-8">
            <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
              Systematic, Student-Centered, Results-Driven Leadership
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-700 sm:text-lg">
              Accomplished and diversely qualified educator with 24 years of
              educational leadership and agricultural education experience,
              bringing a leadership philosophy centered on stability and growth.
              Proficient in federal, state, and local budget management, policy
              compliance, stakeholder collaboration, and legislative/public
              policy processes. Documented results include raising CTAE
              End-of-Pathway Assessment passing rates from 34.9% to 64.16% in
              Sumter County and from 41.29% to 80.8% in Tift County, while
              helping launch Tift County High School’s artificial intelligence
              pathway.
            </p>
          </div>
        </div>
      </section>

      {/* Tift County Schools 2026–2027 At a Glance */}
      <section className="border-y border-[#DCD8CF] bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
              Tift County Schools 2026–2027 At a Glance
            </h2>
            <p className="text-xs text-stone-500">
              11 schools and 3 programs, FY26 benchmark data
            </p>
          </div>

          <div className="mt-8 grid divide-y divide-[#DCD8CF] border border-[#DCD8CF] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {DISTRICT_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col justify-between p-6">
                <div>
                  <div className="text-xs font-semibold text-stone-500">
                    {metric.label}
                  </div>
                  <div className="font-serif-display mt-2 text-3xl font-bold tracking-tight text-[#0F2537] tabular-nums sm:text-4xl">
                    {metric.value}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Sections */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
          Application Materials
        </h2>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {QUICK_LINKS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between border-t border-[#0F2537] pt-5"
            >
              <div>
                <h3 className="font-serif-display text-xl font-bold text-[#0F2537]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate(item.target)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2537] underline decoration-stone-400 underline-offset-4 transition-colors hover:text-amber-800"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
