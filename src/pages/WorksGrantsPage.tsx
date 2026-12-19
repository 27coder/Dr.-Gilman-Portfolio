import { PageBanner } from '../components/PageBanner';

const DISTRICT_GRANTS_2026 = [
  {
    amount: '$36,000',
    title: 'High Demand Career Equipment Grant',
  },
  {
    amount: '$15,000',
    title: 'Computer Science Credential Grant',
  },
  {
    amount: '$8,000',
    title: 'Computer Science Teacher Equipment & Community Grant',
  },
];

const SCHOLARLY_ITEMS = [
  {
    meta: 'September 2026, ACTE Region II (Lexington, KY)',
    title:
      'AI-Ready Classrooms: Bridging Instruction, Leadership, and Ethics in K-12 Education (co-presented)',
  },
  {
    meta: '2025 Presentation',
    title: '(Add link/PDF from your CV)',
    muted: true,
  },
  {
    meta: 'Unpublished Manuscript',
    title:
      'Co-authored rural K–12 AI pathway case study (reporting >20 percentage-point average pretest-to-midterm gain across 44 Foundations of AI students)',
  },
];

const PRIOR_GRANTS = [
  { label: 'Ignite CCA Capital Campaign', amount: '$985,000 in pledges' },
  { label: 'Mattie Marshall Grant (Co-Author)', amount: '$25,000' },
  {
    label: 'Georgia Power Regional Partner Grant (Author)',
    amount: '$20,000 cumulative',
  },
];

export function WorksGrantsPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Works & Grants"
        title="Research, Presentations & Grant Leadership"
        subtitle="Documented scholarly contributions, regional and national presentations, and competitive grant funding supporting K–12 innovation."
      />

      {/* 2026 District Grants */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
            2026 District Grants ($59,000 Total)
          </h2>
          <span className="text-sm font-medium text-stone-600">
            Awarded in 2026
          </span>
        </div>

        <div className="mt-6 grid divide-y divide-[#DCD8CF] border border-[#DCD8CF] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {DISTRICT_GRANTS_2026.map((grant) => (
            <div key={grant.title} className="p-6 sm:p-8">
              <div className="font-serif-display text-3xl font-bold text-[#0F2537] tabular-nums sm:text-4xl">
                {grant.amount}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-base">
                {grant.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Presentations & Scholarly Works */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8">
            <h2 className="font-serif-display text-2xl font-bold text-[#0F2537]">
              Presentations &amp; Scholarly Works
            </h2>

            <div className="mt-5 divide-y divide-[#DCD8CF] border-t border-[#DCD8CF]">
              {SCHOLARLY_ITEMS.map((item) => (
                <div key={item.meta} className="py-5 last:pb-0">
                  <div className="text-xs font-semibold text-stone-500">
                    {item.meta}
                  </div>
                  <p
                    className={`mt-1 text-base leading-relaxed ${
                      item.muted
                        ? 'text-stone-500 italic'
                        : 'font-medium text-[#0F2537]'
                    }`}
                  >
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8">
              <h3 className="font-serif-display border-b border-[#DCD8CF] pb-3 text-xl font-bold text-[#0F2537]">
                Prior Publications &amp; Awards
              </h3>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-stone-700">
                <li className="border-l-2 border-[#0F2537] pl-4">
                  Gilman, D., &amp; Sealy, J. (2012). Relevance, Rigor and
                  Authenticity in Agricultural Education: A Practical Approach
                  to All Three.{' '}
                  <span className="italic">
                    The Agricultural Education Magazine
                  </span>
                  .
                </li>
                <li className="border-l-2 border-[#0F2537] pl-4">
                  Gilman, D., Parr, B.A., &amp; Peake, J.B. (2014). The Merger
                  of the NFA &amp; FFA —{' '}
                  <span className="font-semibold text-[#0F2537]">
                    two Distinguished Manuscript Awards
                  </span>
                  , AAAE Southern Region Conference, Dallas, TX.
                </li>
              </ul>
            </div>

            <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8">
              <h3 className="font-serif-display border-b border-[#DCD8CF] pb-3 text-xl font-bold text-[#0F2537]">
                Additional Prior Grants &amp; Campaigns
              </h3>
              <dl className="mt-5 divide-y divide-[#DCD8CF] text-sm">
                {PRIOR_GRANTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="font-medium text-[#0F2537]">{item.label}</dt>
                    <dd className="shrink-0 font-semibold text-amber-800 tabular-nums">
                      {item.amount}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
