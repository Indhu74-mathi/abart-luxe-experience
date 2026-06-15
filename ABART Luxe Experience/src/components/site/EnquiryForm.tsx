import { useState } from "react";
import { Send, Calendar, Users, Mail, Building2, Type } from "lucide-react";

export function EnquiryForm() {
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const fields = [
    { name: "name", label: "Your Name", type: "text", icon: Users, placeholder: "Full name" },
    { name: "email", label: "Email Address", type: "email", icon: Mail, placeholder: "you@company.com" },
    { name: "company", label: "Company / Family Name", type: "text", icon: Building2, placeholder: "Organization or family name" },
    { name: "eventType", label: "Event Type", type: "text", icon: Type, placeholder: "Wedding, corporate retreat, product launch..." },
    { name: "eventDate", label: "Preferred Date", type: "date", icon: Calendar, placeholder: "" },
  ];

  return (
    <div className="relative">
      {/* Decorative top accent */}
      <div className="absolute -top-px left-0 right-0 h-[2px] bg-brand-orange" />

      <div className="relative bg-brand-white border border-brand-black/10 p-8 md:p-12 lg:p-16 rounded-xl">
        {/* Header */}
        <div className="mb-10 md:mb-14">
          <span className="eyebrow text-brand-orange block mb-4">Event Brief</span>
          <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-black leading-[1.05]">
            Tell us about<br />your <em className="italic">next moment.</em>
          </h3>
        </div>

        {submitted ? (
          <div className="py-16 text-center" data-reveal="up" data-shown="true">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-orange/10 text-brand-orange mb-6">
              <Send size={28} />
            </div>
            <h4 className="font-display text-2xl md:text-3xl text-brand-black mb-3">Brief received.</h4>
            <p className="text-brand-black/60 text-lg">We&apos;ll come back with a point of view — usually within 48 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-0">
            {/* Form grid - 2 columns on desktop */}
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-8">
              {fields.map((field) => {
                const Icon = field.icon;
                const isFocused = focused === field.name;
                return (
                  <div key={field.name} className="relative group">
                    <label className="block">
                      <span className="eyebrow text-brand-black/40 block mb-3 transition-colors duration-300 group-focus-within:text-brand-orange">
                        {field.label}
                      </span>
                      <div className="relative flex items-center">
                        <Icon 
                          size={18} 
                          className={`absolute left-0 transition-colors duration-300 ${
                            isFocused ? "text-brand-orange" : "text-brand-black/20"
                          }`}
                        />
                        <input
                          required
                          type={field.type}
                          name={field.name}
                          placeholder={field.placeholder}
                          onFocus={() => setFocused(field.name)}
                          onBlur={() => setFocused(null)}
                          className="w-full bg-transparent border-b border-brand-black/15 py-3 pl-7 text-lg text-brand-black placeholder:text-brand-black/25 focus:outline-none focus:border-brand-orange transition-all duration-300"
                        />
                      </div>
                    </label>
                  </div>
                );
              })}
            </div>

            {/* Message textarea - full width */}
            <div className="mt-10 relative group">
              <label className="block">
                <span className="eyebrow text-brand-black/40 block mb-3 transition-colors duration-300 group-focus-within:text-brand-orange">
                  Tell us more
                </span>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your vision, audience size, venue preferences, or any special requirements..."
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b border-brand-black/15 py-3 text-lg text-brand-black placeholder:text-brand-black/25 focus:outline-none focus:border-brand-orange transition-all duration-300 resize-none"
                />
              </label>
            </div>

            {/* Submit row */}
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <p className="text-sm text-brand-black/40 max-w-sm">
                By submitting, you agree to our response timeline of 48 hours. 
                We treat every brief with complete confidentiality.
              </p>
              <button
                type="submit"
                className="group relative inline-flex items-center gap-3 bg-brand-orange text-brand-white px-10 py-5 rounded-lg text-[11px] uppercase tracking-[0.3em] font-medium overflow-hidden transition-all duration-500 hover:bg-brand-black hover:pr-12"
              >
                <span className="relative z-10">Send Brief</span>
                <Send size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="absolute inset-0 bg-brand-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out rounded-lg" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
