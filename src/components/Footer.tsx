import { NAV_ITEMS, type PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#DCD8CF] bg-[#091723] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-slate-800 pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif-display text-lg font-bold text-white">
              Donald F. Gilman, PhD
            </h2>
            <p className="mt-1 text-sm text-amber-200/90">
              Collaborate, Learn, Achieve
            </p>
            <div className="mt-4 space-y-1 text-sm text-slate-300">
              <div>
                <a
                  href="https://www.google.com/maps/search/330+Terrell+Rd,+Ashburn,+GA+31714?entry=gmail&source=g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white"
                >
                  330 Terrell Rd, Ashburn, GA 31714
                </a>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                <a
                  href="tel:+12294450463"
                  className="underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white"
                >
                  (229) 445-0463
                </a>
                <a
                  href="mailto:donald.gilman@yahoo.com"
                  className="underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white"
                >
                  donald.gilman@yahoo.com
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-slate-400">
              Pages
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-slate-400">
              Search Notice
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Under Georgia law, the names and application materials of up to
              three finalists are made public at least 14 days before the
              Board’s final vote. Candidates should not directly contact Board
              members.
            </p>
          </div>
        </div>

        <div className="mt-6 text-xs text-slate-500">
          Application Portfolio for Tift County Board of Education Superintendent Search
        </div>
      </div>
    </footer>
  );
}
