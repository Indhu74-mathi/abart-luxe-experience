import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  /** Variant controls hover/contrast against transparent dark hero vs. solid header. */
  surface?: "transparent" | "solid";
  className?: string;
};

export function ThemeToggle({ surface = "solid", className = "" }: Props) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  // Glassmorphism — adapts to whichever surface the nav is on.
  const base =
    surface === "transparent"
      ? "bg-white/10 border-white/25 text-white hover:bg-white/20"
      : "bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/15 text-brand-black dark:text-white hover:bg-black/10 dark:hover:bg-white/20";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-500 hover:scale-105 active:scale-95 ${base} ${className}`}
    >
      <Sun
        size={16}
        strokeWidth={1.75}
        className={`absolute transition-all duration-500 ${
          isDark ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
        }`}
      />
      <Moon
        size={16}
        strokeWidth={1.75}
        className={`absolute transition-all duration-500 ${
          isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
        }`}
      />
    </button>
  );
}