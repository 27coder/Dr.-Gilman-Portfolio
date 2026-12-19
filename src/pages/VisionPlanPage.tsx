import { PageBanner } from '../components/PageBanner';

const ROADMAP_PHASES = [
  {
    phase: 'Year 1: Foundation',
    title: 'Listen, Align & Stabilize',
    description:
      'Deepen relationships with the Board, staff, families, churches, civic groups, and media; audit academic and CTAE programs; communicate the budget, millage, and ESPLOST in plain language; reinforce safety, facilities, and transportation operations.',
  },
  {
    phase: 'Years 2–3: Expansion',
    title: 'Build & Scale Pathways',
    description:
      'Launch and expand the Innovative Learning and Career Academy; grow dual enrollment, industry certifications, and career pathways with ABAC, the University of Georgia Tifton Campus, Southern Regional Technical College, and local employers; scale responsible AI training and educator support.',
  },
  {
    phase: 'Year 4: Sustainability',
    title: 'System of Choice in South Georgia',
    description:
      'Sustain measurable gains in student achievement and graduation outcomes; become a regional magnet for recruiting, developing, and retaining high-quality educators; establish Tift County Schools as a recognized model for rural K–12 innovation and career readiness.',
  },
];

const BOARD_PRIORITIES = [
  {
    title: 'Student Achievement',
    description:
      'Data-driven growth demonstrated through SLOs, data teams, and Tift’s AI pathway case study results.',
  },
  {
    title: 'Financial Management',
    description:
      'Experienced in federal, state, and local CTAE budgeting, grant acquisition, and plain-language fiscal stewardship.',
  },
  {
    title: 'Board Relations',
    description:
      'Respects the line between policy and administration while keeping all Board members equally informed.',
  },
  {
    title: 'Public Communication',
    description:
      'Proven record engaging families, staff, churches, civic groups, business leaders, and media.',
  },
  {
    title: 'College & Career Partnerships',
    description:
      'Deep ties with employers and higher education (including leading Ignite CCA’s $985,000 capital campaign).',
  },
  {
    title: 'Technology & Responsible AI',
    description:
      'Hands-on leadership launching Tift County’s AI pathway, pilots, and ethical AI frameworks.',
  },
  {
    title: 'Recruiting & Retaining Talent',
    description:
      'Mentoring, TKES evaluation experience, and professional development leadership across multiple schools.',
  },
  {
    title: 'Safety & Steady Leadership',
    description:
      'High school assistant principal experience and calm, resourceful problem-solving under pressure.',
  },
  {
    title: 'Integrity & Commitment',
    description:
      'Deep South Georgia roots and long-term dedication to Tift County students and families.',
  },
];

export function VisionPlanPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Vision & Plan"
        title="Positioning Tift County Schools as a System of Choice"
        subtitle="A practical, student-centered 3–4 year roadmap grounded in measurable achievement, fiscal stewardship, and career-ready innovation."
      />

      {/* Definition of a Great School System */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <blockquote className="border border-[#DCD8CF] border-l-4 border-l-[#0F2537] bg-white p-7 sm:p-9">
          <div className="text-sm font-semibold text-[#0F2537]">
            Definition of a Great School System
          </div>
          <p className="font-serif-display mt-3 text-lg leading-relaxed text-[#0F2537] sm:text-xl">
            A great school system ensures every student receives a complete,
            valuable, meaningful, and personally rewarding education—grounded in
            documented student achievement, responsible stewardship of public
            funds, safe and well-run campuses, strong partnerships with families
            and employers, and ethical, steady leadership that keeps students at
            the center of every decision.
          </p>
        </blockquote>
      </section>

      {/* Proposed Innovative Learning and Career Academy */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
          Proposed Innovative Learning and Career Academy
        </h2>

        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div className="border border-[#DCD8CF] bg-white p-7 sm:p-8">
            <h3 className="font-serif-display text-xl font-bold text-[#0F2537]">
              9th-Grade Launch
            </h3>
            <p className="mt-3 text-base leading-relaxed text-stone-600">
              Begin structured career planning in ninth grade so every student
              connects academic coursework to real-world pathways early in high
              school.
            </p>
          </div>

          <div className="border border-[#DCD8CF] bg-white p-7 sm:p-8">
            <h3 className="font-serif-display text-xl font-bold text-[#0F2537]">
              Responsible AI Across Pathways
            </h3>
            <p className="mt-3 text-base leading-relaxed text-stone-600">
              Integrate practical, ethical AI use across four core high-demand
              sectors: Healthcare, Computer Science, Advanced Manufacturing, and
              Agriculture.
            </p>
          </div>
        </div>
      </section>

      {/* 3–4 Year Strategic Roadmap */}
      <section className="border-y border-[#DCD8CF] bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
            3–4 Year Strategic Roadmap
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {ROADMAP_PHASES.map((item) => (
              <div
                key={item.phase}
                className="border-t-2 border-[#0F2537] pt-4"
              >
                <div className="text-xs font-semibold text-amber-800">
                  {item.phase}
                </div>
                <h3 className="font-serif-display mt-2 text-xl font-bold text-[#0F2537]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alignment to the 9 Board Leadership Priorities */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
          Alignment to the 9 Board Leadership Priorities
        </h2>

        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {BOARD_PRIORITIES.map((priority) => (
            <div
              key={priority.title}
              className="border-t border-[#DCD8CF] pt-4"
            >
              <h3 className="font-serif-display text-lg font-bold text-[#0F2537]">
                {priority.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {priority.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
