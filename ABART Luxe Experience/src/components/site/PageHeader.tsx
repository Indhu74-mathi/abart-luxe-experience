import { SiteShell } from "./SiteShell";
import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="relative bg-brand-black text-brand-white pt-40 pb-24 px-6 lg:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="inline-flex items-center gap-3 text-brand-orange mb-8">
          <div className="w-10 h-px bg-brand-orange" />
          <span className="text-[10px] uppercase tracking-[0.4em] font-medium">{eyebrow}</span>
        </div>
        <h1 className="font-serif text-[clamp(48px,8vw,120px)] leading-[0.95] text-balance max-w-[18ch]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-8 text-lg md:text-xl text-white/60 max-w-[60ch] font-light leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export { SiteShell };