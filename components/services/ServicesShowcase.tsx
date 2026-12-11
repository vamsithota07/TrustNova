import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { WHATSAPP_URL } from "@/lib/constants";

/* Services page, dark theme. Hero with the film's emblem as the centrepiece, a tilted ribbon of what we make,
   one row per service with its own visual, then a band of plain facts. Every fact matches lib/service-pages.ts. */

const quote = (what: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(`Hi TrustNova, I'd like a quote for ${what}.`)}`;

const RIBBON = ["Logo design", "Brand identity", "Website design", "Launch & care", "Digital marketing", "Animated reels", "Google and Meta ads", "Google Business Profile"];

type Service = { n: string; title: string; line: string; body: string; bullets: string[]; href: string; visual: "logo" | "brand" | "web" | "launch" | "growth" };
const SERVICES: Service[] = [
  { n: "01", title: "Logo Design", line: "A logo people remember, built from your story.", visual: "logo", href: "/services/logo-design-hyderabad",
    body: "We start with your story and your customers, sketch three different directions, then refine the one you pick until it feels right.",
    bullets: ["3 unique initial concepts", "Unlimited refinements", "Colour palette and font pairing", "Every file format: PNG, JPG, SVG, PDF, AI"] },
  { n: "02", title: "Brand Identity", line: "One look, everywhere your customers see you.", visual: "brand", href: "/services/brand-identity-design",
    body: "Your logo grows into a complete look: the same colours, fonts and style on your cards, packaging, posts and WhatsApp.",
    bullets: ["Everything in logo design", "Business cards and letterhead", "Social media post templates", "Brand style guide (10-15 page PDF)"] },
  { n: "03", title: "Website Design & Development", line: "A website that turns visitors into enquiries.", visual: "web", href: "/services/website-design-hyderabad",
    body: "Designed for phones first, built to load fast, and set up so a visitor can message you on WhatsApp in one tap.",
    bullets: ["Custom, mobile-first design", "Up to 8 pages", "Contact form and WhatsApp click-to-chat", "Live in 2-4 weeks"] },
  { n: "04", title: "Launch & Website Care", line: "We handle the tech. You open for business.", visual: "launch", href: "/services/website-design-hyderabad",
    body: "Domain, hosting, security and testing are taken care of, in your name, and we stay with you after launch.",
    bullets: ["Domain, DNS and hosting setup", "SSL, speed and device testing", "30 days of support after launch", "Optional monthly care plan"] },
  { n: "05", title: "Digital Marketing", line: "Then we help the right people find you.", visual: "growth", href: "/services/digital-marketing-hyderabad",
    body: "A monthly plan to get you found on Google, seen on social media and chosen over the shop next door.",
    bullets: ["SEO and Google Business Profile", "Social media content and reels", "Google and Meta ads", "Clear monthly reports"] },
];

const FACTS = [
  { big: "3-5", unit: "days", label: "to your first logo concepts" },
  { big: "2-4", unit: "weeks", label: "to a live website" },
  { big: "30", unit: "days", label: "of support after launch" },
  { big: "100", unit: "%", label: "of the files and code are yours" },
];

const VISUALS: Record<Service["visual"], { src: string; alt: string }> = {
  logo: { src: "/services/logo.webp", alt: "A logo mark built on its construction grid, with three concept sketches below" },
  brand: { src: "/services/brand.webp", alt: "A brand kit: business cards, letterhead, cup, box, tote bag and colour swatches sharing one mark" },
  web: { src: "/services/web.webp", alt: "The same website on a laptop and a phone, with a WhatsApp chat button" },
  launch: { src: "/services/launch.webp", alt: "A launch checklist with every item ticked, beside a padlock, a speed dial and a rocket" },
  growth: { src: "/services/marketing.webp", alt: "A phone showing a business pinned on a map, surrounded by search, video, like, ads and growth icons" },
};

function Visual({ kind }: { kind: Service["visual"] }) {
  const v = VISUALS[kind];
  return (
    <div className="sv-panel relative aspect-[5/4] overflow-hidden">
      {/* already sized and compressed webp (54 to 145 KB), so skip the optimizer and load with the page */}
      <Image src={v.src} alt={v.alt} fill unoptimized loading="eager" className="sv-zoom object-cover" />
    </div>
  );
}

export default function ServicesShowcase() {
  return (
    <>
      {/* Hero */}
      <section className="sv-hero relative w-full overflow-hidden pb-10 md:pb-16">
        <div className="sv-glow sv-glow-a" aria-hidden />
        <div className="sv-glow sv-glow-b" aria-hidden />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <div className="sv-in text-center" style={{ animationDelay: "0s" }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E08A62]">Services</p>
            <h1 className="mt-4 font-display font-bold leading-[0.95] tracking-[-0.045em] text-[clamp(2.7rem,8vw,6.5rem)]">
              <span className="sv-silver">Logo, brand, web</span>
              <br />
              <span className="sv-ember">&amp; marketing.</span>
            </h1>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-6 md:mt-4 lg:grid-cols-[1fr_minmax(0,1.2fr)_1fr]">
            <div className="order-2 grid grid-cols-2 gap-4 lg:order-1 lg:grid-cols-1 lg:justify-items-end">
              <div className="sv-in sv-glass w-full max-w-[230px] p-5" style={{ animationDelay: "0.2s" }}>
                <p className="font-display text-4xl font-bold text-[#F8F5F1]">3</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#9C9189]">logo concepts to choose from</p>
              </div>
              <div className="sv-in sv-glass w-full max-w-[230px] p-5 lg:mr-10" style={{ animationDelay: "0.35s" }}>
                <p className="font-display text-4xl font-bold text-[#F8F5F1]">1</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#9C9189]">fixed quote, no surprises</p>
              </div>
            </div>

            <div className="sv-in order-1 lg:order-2" style={{ animationDelay: "0s" }}>
              <div className="sv-emblem relative mx-auto w-[86%] max-w-[520px]">
                <Image src="/services/emblem.webp" alt="The TrustNova emblem, built from glowing tiles" width={691} height={725} priority className="sv-float sv-blend h-auto w-full" />
              </div>
            </div>

            <div className="sv-in order-3 text-center lg:text-left" style={{ animationDelay: "0.3s" }}>
              <p className="mx-auto max-w-[300px] text-[15px] leading-relaxed text-[#CFC4BA] lg:mx-0">
                Logo design, brand identity, websites and digital marketing from one studio in Hyderabad, for businesses worldwide.
                Use one service or all five.
              </p>
              <a href={quote("a project")} target="_blank" rel="noopener noreferrer" className="sv-btn mt-6 inline-flex items-center gap-2">
                Get a free quote <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tilted ribbon */}
      <div className="sv-ribbon-wrap" aria-hidden>
        <div className="sv-ribbon">
          <div className="sv-track">
            {[...RIBBON, ...RIBBON].map((t, i) => (
              <span key={i} className="flex items-center gap-6 whitespace-nowrap">
                {t}
                <svg width="18" height="18" viewBox="0 0 24 24" className="shrink-0"><path d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z" fill="#D2643E" /></svg>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* One row per service */}
      <section className="relative w-full py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <Reveal y={24} className="mb-12 text-center md:mb-20">
            <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-bold tracking-[-0.04em] text-[#F8F5F1]">Our services</h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#CFC4BA] md:text-base">
              Five services that work on their own or together, from the first sketch of your logo to the customers who find you on Google.
            </p>
          </Reveal>

          <div className="flex flex-col gap-20 md:gap-28">
            {SERVICES.map((s, i) => (
              <article key={s.n} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Reveal y={32} className={i % 2 ? "lg:order-2" : ""}>
                  <p className="font-display text-sm font-bold tabular-nums text-[#E08A62]">{s.n} / 05</p>
                  <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F8F5F1]">{s.title}</h3>
                  <p className="mt-3 text-lg font-medium text-[#F8F5F1]/85">{s.line}</p>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#CFC4BA]">{s.body}</p>
                  <ul className="mt-6 space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3 text-[15px] text-[#CFC4BA]">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D2643E]/40 bg-[#D2643E]/10">
                          <Check className="h-3.5 w-3.5 text-[#E08A62]" strokeWidth={2.5} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link href={s.href} className="sv-btn-ghost inline-flex items-center gap-2">See what is included <ArrowUpRight className="h-4 w-4" /></Link>
                    <a href={quote(s.title)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-[#E08A62] hover:text-[#F2A36B]">Get a quote</a>
                  </div>
                </Reveal>
                <Reveal y={40} scale={0.96} delay={0.1} className={i % 2 ? "lg:order-1" : ""}>
                  <div className="sv-visual relative">
                    <div className="sv-visual-glow" aria-hidden />
                    <Visual kind={s.visual} />
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Facts band */}
      <section className="w-full px-5 md:px-10">
        <Reveal y={24} className="sv-facts mx-auto grid max-w-[1400px] grid-cols-2 gap-y-8 px-6 py-10 md:grid-cols-4 md:px-12 md:py-14">
          {FACTS.map((f) => (
            <div key={f.label} className="text-center">
              <p className="font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-[#F8F5F1]">
                {f.big}<span className="ml-1 text-[0.45em] text-[#E08A62]">{f.unit}</span>
              </p>
              <p className="mx-auto mt-3 max-w-[160px] text-sm text-[#CFC4BA]">{f.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Not sure */}
      <section className="w-full px-5 py-16 md:px-10 md:py-24">
        <Reveal y={24} className="sv-cta relative mx-auto max-w-[1400px] overflow-hidden px-6 py-12 text-center md:py-16">
          <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-0.035em] text-[#F8F5F1]">Not sure where to start?</h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] text-[#CFC4BA] md:text-base">Answer two quick questions and we&apos;ll point you to the right service.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/recommend" className="sv-btn inline-flex items-center gap-2">Find my package <ArrowUpRight className="h-4 w-4" /></Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="sv-btn-ghost inline-flex items-center gap-2">Chat on WhatsApp</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
