import { ArrowRight } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import type { PageId } from '../types';

interface CredentialsPageProps {
  onNavigate: (page: PageId) => void;
}

const EDUCATION_ITEMS = [
  {
    date: 'Jan 2022',
    credential: 'Educational Leadership – Tier II Certification',
    institution: 'Valdosta State University',
  },
  {
    date: 'Jun 2019',
    credential: 'Educational Leadership – Tier I Certification',
    institution: 'University of West Georgia',
  },
  {
    date: 'Aug 2013',
    credential: 'PhD, Career and Technical Education',
    institution: 'Auburn University',
  },
  {
    date: 'May 2010',
    credential: 'EdS, AgriScience Education',
    institution: 'Auburn University',
  },
  {
    date: 'Dec 2007',
    credential: 'Master of Agricultural Leadership (MAL)',
    institution: 'University of Georgia',
  },
  {
    date: 'Dec 2005',
    credential: 'Teacher Certification',
    institution: 'Fort Valley State University',
  },
  {
    date: 'Jun 1983',
    credential: 'Bachelor of Business Administration (BBA)',
    institution: 'Georgia Southwestern State University',
  },
];

const CAREER_TIMELINE = [
  {
    period: 'Jul 2023 – Present',
    role: 'Director of Career, Technical and Agricultural Education & High School Assistant Principal Duties',
    org: 'Tift County School District (Tifton, GA)',
  },
  {
    period: 'Jul 2020 – Jun 2023',
    role: 'CEO, Ignite College and Career Academy',
    org: 'Sumter County School District (Americus, GA)',
  },
  {
    period: 'Jul 2017 – 2020',
    role: 'Director of Career, Technical and Agricultural Education',
    org: 'Sumter County School District (Americus, GA)',
  },
  {
    period: 'Jul 2018 – Present',
    role: 'Adjunct Professor of Agriculture Education',
    org: 'Murray State University (Murray, KY)',
  },
  {
    period: 'Jul 2003 – Jun 2017',
    role: 'Agricultural Educator',
    org: 'Lee County High School (2012–2017), Worth County High School (2005–2012), Worth County Middle School (2003–2005)',
  },
];

export function CredentialsPage({ onNavigate }: CredentialsPageProps) {
  const checklistItems: {
    label: string;
    note: string;
    targetPage?: PageId;
  }[] = [
    { label: 'Letter of Interest', note: 'Link PDF from Drive' },
    { label: 'Résumé / Professional Vitae', note: 'Link PDF from Drive' },
    { label: 'Georgia Educator Certification', note: 'Link PDF from Drive' },
    {
      label: 'Three Professional References',
      note: 'Letters of recommendation available below',
    },
    {
      label: 'Published Articles & Presentations (last 3 years)',
      note: 'View Works & Grants page',
      targetPage: 'works-grants',
    },
    {
      label: 'AI Video Statement (≤12 min) & Slide Deck',
      note: 'View AI in Education page',
      targetPage: 'ai-education',
    },
    {
      label: '5-Year Strategic Plan & Definition of a Great School System',
      note: 'View Vision & Plan page',
      targetPage: 'vision-plan',
    },
    {
      label: 'Signed Background-Check Consent Form',
      note: 'Submit directly via email (confidential; do not post publicly)',
    },
  ];

  return (
    <div>
      <PageBanner
        eyebrow="Credentials"
        title="Credentials, Experience & Application Packet"
        subtitle="24 years of educational experience, Tier II Georgia certification, and a complete superintendent application checklist."
      />

      {/* Application Checklist */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DCD8CF] pb-5 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif-display text-2xl font-bold text-[#0F2537]">
                Application Checklist
              </h2>
              <p className="mt-1 text-xs text-stone-500">
                All materials due within 10 days of initial submission.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <div className="text-stone-600">
                Deadline:{' '}
                <span className="font-semibold text-[#0F2537]">
                  Friday, January 22, 2027
                </span>
              </div>
              <a
                href="mailto:suptsearch@tiftschools.com"
                className="inline-flex items-center bg-[#0F2537] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#193b56] sm:text-sm"
              >
                suptsearch@tiftschools.com
              </a>
            </div>
          </div>

          <ul className="mt-2 divide-y divide-[#DCD8CF]">
            {checklistItems.map((item) => (
              <li
                key={item.label}
                className="flex flex-col justify-between gap-1.5 py-4 sm:flex-row sm:items-center"
              >
                <span className="text-sm font-semibold text-[#0F2537] sm:text-base">
                  {item.label}
                </span>

                <div className="sm:text-right">
                  {item.targetPage ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(item.targetPage!)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 underline decoration-amber-700/40 underline-offset-4 hover:text-[#0F2537] sm:text-sm"
                    >
                      {item.note}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="text-xs text-stone-500 sm:text-sm">
                      {item.note}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Letters of Recommendation */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8">
          <h2 className="font-serif-display border-b border-[#DCD8CF] pb-3 text-2xl font-bold text-[#0F2537]">
            Letters of Recommendation
          </h2>
          <ul className="mt-2 divide-y divide-[#DCD8CF]">
            {[
              {
                title: 'Representative Bill Yearta (District 152, Georgia House of Representatives)',
                href: './recommendations/Yearta_Rec.pdf',
              },
              {
                title: 'Letter of Recommendation — Williams',
                href: './recommendations/Williams_Rec.pdf',
              },
              {
                title: 'Letter of Recommendation — GLASS',
                href: './recommendations/GLASS_Rec.pdf',
              },
            ].map((rec) => (
              <li
                key={rec.href}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
              >
                <span className="text-sm font-semibold text-[#0F2537] sm:text-base">
                  {rec.title}
                </span>
                <a
                  href={rec.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 underline decoration-amber-700/40 underline-offset-4 hover:text-[#0F2537] sm:text-sm"
                >
                  View PDF
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Education & Certification + Career Snapshot */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-serif-display border-b border-[#DCD8CF] pb-3 text-2xl font-bold text-[#0F2537]">
              Education &amp; Certification
            </h2>

            <dl className="mt-4 divide-y divide-[#DCD8CF]">
              {EDUCATION_ITEMS.map((edu) => (
                <div key={edu.credential} className="py-3.5 first:pt-1 last:pb-0">
                  <dt className="text-sm font-bold text-[#0F2537]">
                    {edu.credential}
                  </dt>
                  <dd className="mt-1 flex items-baseline justify-between gap-2 text-xs text-stone-600">
                    <span>{edu.institution}</span>
                    <span className="shrink-0 text-stone-500 tabular-nums">
                      {edu.date}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-serif-display border-b border-[#DCD8CF] pb-3 text-2xl font-bold text-[#0F2537]">
              Career Snapshot
            </h2>

            <div className="mt-4 divide-y divide-[#DCD8CF]">
              {CAREER_TIMELINE.map((job) => (
                <div
                  key={job.period + job.role}
                  className="grid gap-1.5 py-4 first:pt-1 last:pb-0 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="text-xs font-medium text-stone-600 tabular-nums sm:col-span-4">
                    {job.period}
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="text-sm font-bold leading-snug text-[#0F2537] sm:text-base">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm text-stone-600">{job.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
