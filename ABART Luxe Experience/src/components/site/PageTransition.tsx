import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Cinematic page transition — a black panel sweeps up over the screen
 * on every route change. Uses TanStack Router's loading state so the
 * cover appears immediately on link click and pulls away once the new
 * page is ready.
 */
export function PageTransition() {
  const status = useRouterState({ select: (s) => s.status });
  const location = useRouterState({ select: (s) => s.location.pathname });
  const [state, setState] = useState<"idle" | "in" | "out">("idle");

  // Drive the cover with router status
  useEffect(() => {
    if (status === "pending") {
      setState("in");
    }
  }, [status]);

  // When location changes (new route committed) → sweep out
  useEffect(() => {
    if (state === "in") {
      const t = window.setTimeout(() => setState("out"), 350);
      return () => window.clearTimeout(t);
    }
  }, [location, state]);

  useEffect(() => {
    if (state === "out") {
      const t = window.setTimeout(() => setState("idle"), 650);
      return () => window.clearTimeout(t);
    }
  }, [state]);

  // Reset to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);

  if (state === "idle") return null;

  return (
    <div className="page-transition" data-state={state} aria-hidden="true">
      <span className="page-transition__mark">ABART</span>
    </div>
  );
}