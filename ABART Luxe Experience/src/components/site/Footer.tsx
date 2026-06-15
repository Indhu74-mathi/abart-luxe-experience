import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white pt-32 pb-12 px-6 lg:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 mb-20 pb-20 border-b border-white/5">
          <div className="lg:col-span-5">
            <div className="inline-block bg-brand-white px-8 py-6 mb-10 rounded-lg">
              <Logo variant="full" className="h-24 md:h-28" />
            </div>
            <h3 className="font-serif text-4xl md:text-5xl leading-[1.05] text-balance">
              Let&rsquo;s create something{" "}
              <em className="text-brand-orange not-italic">extraordinary.</em>
            </h3>
            <Link
              to="/contact"
              className="inline-flex items-center gap-4 mt-10 bg-brand-orange text-brand-white py-4 px-8 rounded-lg hover:bg-brand-orange/90 transition-colors text-[11px] uppercase tracking-[0.25em] font-medium"
            >
              Start Your Journey →
            </Link>
          </div>
          <div className="lg:col-span-2 lg:col-start-8">
            <h4 className="text-brand-orange text-[10px] uppercase tracking-[0.3em] mb-6">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-white/60 font-light">
              <li><Link to="/about" className="hover:text-brand-orange">Legacy</Link></li>
              <li><Link to="/services" className="hover:text-brand-orange">Services</Link></li>
              <li><Link to="/retreats" className="hover:text-brand-orange">Retreats</Link></li>
              <li><Link to="/blog" className="hover:text-brand-orange">Journal</Link></li>
              <li><Link to="/contact" className="hover:text-brand-orange">Contact</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-brand-orange text-[10px] uppercase tracking-[0.3em] mb-6">
              Contact
            </h4>
            <address className="not-italic text-sm text-white/60 font-light leading-loose">
              ABART Enterprises India Pvt Ltd<br />
              New Delhi · Mumbai · Bengaluru<br />
              <a href="mailto:hello@abartindia.com" className="hover:text-brand-orange">hello@abartindia.com</a><br />
              <a href="tel:+919876543210" className="hover:text-brand-orange">+91 98765 43210</a>
            </address>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
          <p>© 2001–2026 ABART Enterprises India Pvt Ltd · 25 Years of Trust</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-orange">Instagram</a>
            <a href="#" className="hover:text-brand-orange">LinkedIn</a>
            <a href="#" className="hover:text-brand-orange">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}