interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function PageBanner({ eyebrow, title, subtitle }: PageBannerProps) {
  return (
    <section className="border-b border-[#DCD8CF] bg-[#0F2537] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <p className="text-sm font-medium text-amber-200">{eyebrow}</p>
        <h1 className="font-serif-display mt-2 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
