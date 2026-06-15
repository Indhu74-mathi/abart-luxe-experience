import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

/* ──────────────────────────────────────────────────────────
   Reveal — fade + translate when element enters viewport.
   Variants: "up" | "mask" | "fade" | "stagger"
   Use stagger on a parent; children with [data-reveal-child]
   animate one-by-one.
   ────────────────────────────────────────────────────────── */

type RevealVariant = "up" | "mask" | "fade" | "stagger" | "image";

interface RevealProps {
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  children: ReactNode;
  once?: boolean;
  threshold?: number;
  style?: CSSProperties;
}

export function Reveal({
  as,
  variant = "up",
  delay = 0,
  className = "",
  children,
  once = true,
  threshold = 0.15,
  style,
}: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }

    // If element is already in viewport, show immediately and skip observer
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top < vh && rect.bottom > 0) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            if (once) io.disconnect();
          } else if (!once) {
            setShown(false);
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [once, threshold]);

  return (
    <Tag
      ref={ref as never}
      data-reveal={variant}
      data-shown={shown ? "true" : "false"}
      className={className}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* ──────────────────────────────────────────────────────────
   SplitReveal — animates each word of a string in sequence.
   Use inside a heading; preserves layout.
   ────────────────────────────────────────────────────────── */

export function SplitReveal({
  text,
  className = "",
  delay = 0,
  step = 60,
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <span ref={ref} className={`split-reveal ${className}`} data-shown={shown}>
      {words.map((w, i) => (
        <span key={i} className="split-reveal-word">
          <span
            className="split-reveal-inner"
            style={{ transitionDelay: `${delay + i * step}ms` }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/* ──────────────────────────────────────────────────────────
   Parallax — translates child Y by scroll progress.
   Lightweight: single rAF loop shared across instances would
   be nicer at scale, but a per-instance listener is fine here.
   ────────────────────────────────────────────────────────── */

export function Parallax({
  speed = 0.2,
  className = "",
  children,
  as,
  style,
}: {
  speed?: number;
  className?: string;
  children: ReactNode;
  as?: ElementType;
  style?: CSSProperties;
}) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    let ticking = false;
    const update = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: -1 (below) → 0 (center) → 1 (above)
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const y = -progress * speed * 100;
      node.style.setProperty("--parallax-y", `${y.toFixed(2)}px`);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <Tag
      ref={ref as never}
      className={`parallax ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}