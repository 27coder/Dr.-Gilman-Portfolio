import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageId } from '../types';
import { cn } from '../lib/utils';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCD8CF] bg-[#F7F5F0]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2537]"
        >
          <div className="font-serif-display text-lg font-bold tracking-tight text-[#0F2537] sm:text-xl">
            Donald F. Gilman, PhD
          </div>
          <div className="text-xs text-stone-600">
            Superintendent Candidate, Tift County Schools
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={cn(
                  'border-b-2 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2537]',
                  isActive
                    ? 'border-[#0F2537] font-semibold text-[#0F2537]'
                    : 'border-transparent font-medium text-stone-600 hover:text-[#0F2537]',
                )}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-2 text-stone-700 hover:text-[#0F2537] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-[#DCD8CF] bg-white px-4 py-2 md:hidden">
          <nav className="flex flex-col divide-y divide-stone-100" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    'py-3 text-left text-sm transition-colors',
                    isActive
                      ? 'font-semibold text-[#0F2537]'
                      : 'font-medium text-stone-600 hover:text-[#0F2537]',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
