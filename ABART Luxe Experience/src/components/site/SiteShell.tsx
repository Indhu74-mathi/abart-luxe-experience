import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-gray text-brand-black">
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}