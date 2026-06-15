import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { SITE_URL, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ABART Enterprises India" },
      { name: "description", content: "Brief us on your next event. New Delhi · Mumbai · Bengaluru." },
      { property: "og:title", content: "Contact ABART Enterprises" },
      { property: "og:description", content: "Tell us about your event — we respond within 48 hours." },
      { property: "og:url", content: `${SITE_URL}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Begin"
        title={<>Brief us on your <em className="not-italic text-brand-orange">next moment.</em></>}
        subtitle="Tell us about the event, the audience, the date. We'll come back with a point of view — usually within 48 hours."
      />
      <section className="py-24 lg:py-32 px-6 lg:px-10 bg-brand-gray">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form container */}
          <div className="lg:col-span-7 xl:col-span-8">
            <EnquiryForm />
          </div>

          {/* Contact sidebar */}
          <aside className="lg:col-span-5 xl:col-span-4 space-y-10 lg:pl-8">
            <div className="sticky top-32">
              <span className="eyebrow text-brand-orange block mb-8">Get in Touch</span>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/919876543210?text=Hi,%20I'd%20like%20to%20enquire%20about%20your%20event%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border border-[#25D366]/30 bg-[#25D366]/5 rounded-lg p-5 mb-8 transition-all duration-300 hover:bg-[#25D366]/10 hover:border-[#25D366]/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.36-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#25D366] block mb-0.5">WhatsApp</span>
                  <p className="font-serif text-xl text-brand-black group-hover:text-[#25D366] transition-colors">+91 98765 43210</p>
                </div>
              </a>

              {[
                ["Email", "hello@abartindia.com"],
                ["Studios", "New Delhi · Mumbai · Bengaluru"],
                ["Hours", "Mon–Sat · 10:00–19:00 IST"],
              ].map(([h, v]) => (
                <div key={h} className="border-t border-brand-black/10 pt-6 pb-6 first:border-t-0 first:pt-0">
                  <span className="text-brand-black/40 text-[10px] uppercase tracking-[0.3em] block mb-2">{h}</span>
                  <p className="font-serif text-xl md:text-2xl text-brand-black">{v}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}