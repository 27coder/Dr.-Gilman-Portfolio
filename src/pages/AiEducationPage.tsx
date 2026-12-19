import { PageBanner } from '../components/PageBanner';

const AI_PROOF_POINTS = [
  {
    title: 'TCHS AI Pathway & CodeCombat Pilot',
    description:
      'Helped launch Tift County High School’s artificial intelligence pathway, supporting Foundations of AI and the CodeCombat pilot with a focus on responsible AI use and ethics.',
  },
  {
    title: 'SEEDS Pilot (Northside Elementary)',
    description:
      'Supported a cross-age mentoring pilot where high school mentors helped younger elementary students explore AI and digital literacy.',
  },
  {
    title: 'CareerClutch Pilot',
    description:
      'Supported an applied career-readiness pilot where students practiced interviewing and reflected on feedback to build communication skills.',
  },
  {
    title: 'Rural K–12 AI Pathway Case Study',
    description:
      'Co-authored study documenting an average gain of more than 20 percentage points from pretest to midterm among 44 Foundations of AI students.',
  },
];

export function AiEducationPage() {
  return (
    <div>
      <PageBanner
        eyebrow="AI in Education"
        title="Practical, Responsible AI in Teaching, Learning & Testing"
        subtitle="Demonstrating how ethical, structured artificial intelligence strengthens instruction, assessment, and career readiness across Tift County Schools."
      />

      {/* Section 1: Required 12-Minute Video Statement */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCD8CF] pb-4">
            <h2 className="font-serif-display text-2xl font-bold text-[#0F2537]">
              Required 12-Minute Video Statement
            </h2>
            <span className="text-xs text-stone-500">
              12 minutes maximum, public view link
            </span>
          </div>

          <div className="mt-6 flex aspect-video w-full flex-col items-center justify-center border border-[#DCD8CF] bg-[#F7F5F0] p-6 text-center">
            <p className="text-sm font-semibold text-[#0F2537]">
              Video embed placeholder (Insert via YouTube or Google Drive)
            </p>
            <p className="mt-1 text-xs text-stone-500">
              Set sharing permission to “Anyone with the link can view”
            </p>
          </div>

          <p className="mt-4 text-sm text-stone-700">
            <span className="font-semibold text-[#0F2537]">Caption:</span>{' '}
            Video Statement (≤12 minutes): Personal Use of Artificial
            Intelligence and How AI Will Transform Instruction and Assessment.
          </p>
        </div>
      </section>

      {/* Section 2: Accompanying Presentation Slide Deck */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="border border-[#DCD8CF] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCD8CF] pb-4">
            <h2 className="font-serif-display text-2xl font-bold text-[#0F2537]">
              Accompanying Presentation Slide Deck
            </h2>
            <span className="text-xs text-stone-500">
              Google Slides, public view link
            </span>
          </div>

          <div className="mt-6 flex aspect-[16/9] w-full flex-col items-center justify-center border border-[#DCD8CF] bg-[#F7F5F0] p-6 text-center">
            <p className="text-sm font-semibold text-[#0F2537]">
              Presentation embed placeholder (Insert via Google Slides)
            </p>
            <p className="mt-1 max-w-md text-xs text-stone-500">
              Select the slide deck used in the video and set sharing to
              “Anyone with the link can view”
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Tift County AI Proof Points */}
      <section className="border-t border-[#DCD8CF] bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif-display text-2xl font-bold tracking-tight text-[#0F2537] sm:text-3xl">
            Tift County AI Proof Points
          </h2>

          <div className="mt-8 grid divide-y divide-[#DCD8CF] border border-[#DCD8CF] md:grid-cols-2 md:divide-x">
            {AI_PROOF_POINTS.map((point) => (
              <div key={point.title} className="p-6 sm:p-8">
                <h3 className="font-serif-display text-xl font-bold text-[#0F2537]">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
