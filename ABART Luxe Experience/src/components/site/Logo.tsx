import { cn } from "@/lib/utils";
import logo from "@/assets/abart-logo.png";

type LogoProps = {
  className?: string;
  /** "mark" = compact icon + wordmark for nav (legible on any bg). "full" = full uploaded artwork. */
  variant?: "mark" | "full";
};

export function Logo({ className, variant = "mark" }: LogoProps) {
  if (variant === "full") {
    return (
      <img
        src={logo}
        alt="ABART Enterprises India Private Limited — Beyond Expectations"
        className={cn("w-auto object-contain", className)}
        loading="eager"
        decoding="async"
      />
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative size-8 grid place-items-center">
        <div className="absolute inset-0 bg-brand-orange [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" />
        <span className="relative text-brand-white text-[10px] font-semibold tracking-tight translate-y-[3px]">
          A
        </span>
      </div>
      <span className="text-[11px] tracking-[0.25em] font-medium uppercase">
        ABART <span className="text-brand-orange">Enterprises</span>
      </span>
    </div>
  );
}