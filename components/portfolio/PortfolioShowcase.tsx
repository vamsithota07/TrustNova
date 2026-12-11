import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, PenTool, Palette, Code2, Rocket, Mail, MessageCircle, Globe, MapPin } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { featuredProjects, portfolioProjects, studioTools } from "@/lib/portfolio";
import { industryCards } from "@/lib/industries";
import { EMAIL, PHONE, WHATSAPP_URL } from "@/lib/constants";

/* Portfolio page, dark theme. A giant PORTFOLIO word with the founder standing in front of it, the three real
   projects, what we work with and how, the concept sites, and a contact block. Every number is true. */

const STEPS = [
  { icon: Compass, t: "Discover", d: "Your business, your customers and what you need the work to do." },
  { icon: PenTool, t: "Sketch", d: "Three different directions, so you choose from real options." },
  { icon: Palette, t: "Design", d: "The chosen direction, refined until it feels exactly like you." },
  { icon: Code2, t: "Build", d: "Fast, mobile-first and set up for enquiries from day one." },
  { icon: Rocket, t: "Launch", d: "Live in your name, tested on every device, and supported after." },
];

const SKILLS = ["Logo design", "Brand identity", "Website design", "Shopify stores", "Amazon and Flipkart stores", "SEO", "Google Business Profile", "Social media reels", "Google and Meta ads"];

export default function PortfolioShowcase() {
  const concepts = portfolioProjects.filter((p) => p.industryId).slice(0, 5);
  return (
    <>
      {/* Hero */}
      <section className="pf-hero relative w-full overflow-hidden">
        <div className="pf-hero-glow" aria-hidden />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span className="text-[#E08A62]">Brand, web &amp; growth studio</span>
            <span className="flex items-center gap-2 text-[#CFC4BA]"><span className="pf-live" aria-hidden />Taking new projects</span>
          </div>

          <div className="relative mt-4">
            <p className="pf-giant sv-in" aria-hidden>PORTFOLIO</p>

            <div className="pf-founder sv-in" style={{ animationDelay: ".2s" }}>
              <Image src="/portfolio/founder-cutout.webp" alt="Vamsi Thota, founder of TrustNova" width={1254} height={1228} priority className="h-auto w-full" />
            </div>

            <div className="pf-intro sv-in relative z-20" style={{ animationDelay: ".35s" }}>
              <p className="pf-hello">Hello, I&apos;m</p>
              <h1 className="font-display text-[clamp(2.6rem,6vw,5.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[#F8F5F1]"><span className="sr-only">TrustNova portfolio by </span>Vamsi<br />Thota</h1>
              <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-[#E08A62]">Founder, TrustNova</p>
              <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed text-[#CFC4BA]">
                I design logos, brands and websites, and run the marketing that brings customers to them. You work with me directly, from the first sketch to launch day.
              </p>
              <p className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9C9189]"><Globe className="h-3.5 w-3.5 text-[#E08A62]" /> Hyderabad, working worldwide</p>
            </div>

            <div className="pf-stats sv-in z-20" style={{ animationDelay: ".5s" }}>
              {[["3", "live client projects"], [String(industryCards.length), "industry concept sites"], ["2", "countries, India and Oman"]].map(([b, l]) => (
                <div key={l} className="flex items-center gap-3 border-b border-white/10 py-4 last:border-0">
                  <span className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-none text-[#E08A62]">{b}</span>
                  <span className="max-w-[110px] text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-[#CFC4BA]">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected projects */}
      <section className="relative z-10 w-full border-t border-white/10 py-14 md:py-20">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <Reveal y={24} className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold uppercase tracking-[-0.03em] text-[#F8F5F1]">Selected projects</h2>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9C9189]">Client work</span>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((p, i) => {
              const body = (
                <>
                  <div className="pf-shot relative aspect-[16/10] overflow-hidden">
                    <Image src={p.image!} alt={p.imageAlt} fill sizes="(max-width: 768px) 92vw, 31vw" quality={90} className="object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                  </div>
                  <div className="mt-5 flex items-start gap-4">
                    <span className="font-display text-[2.6rem] font-bold leading-none text-[#D2643E]">{p.number}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-bold uppercase tracking-[-0.01em] text-[#F8F5F1]">{p.title}</h3>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9C9189]">{p.category}</p>
                    </div>
                    {p.href && <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#CFC4BA] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E08A62]" />}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#CFC4BA]">{p.description}</p>
                </>
              );
              return (
                <Reveal key={p.id} y={30} delay={i * 0.1}>
                  {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block">{body}</a> : <div className="group">{body}</div>}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills, process, note */}
      <section className="w-full border-t border-white/10">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-[1fr_1.15fr_0.85fr]">
          <Reveal y={24} className="border-b border-white/10 px-5 py-12 md:px-10 lg:border-b-0 lg:border-r">
            <h2 className="font-display text-xl font-bold uppercase tracking-[-0.01em] text-[#F8F5F1]">What I work on</h2>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E08A62]">Services</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SKILLS.map((s) => <span key={s} className="rounded-md border border-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#CFC4BA]">{s}</span>)}
            </div>
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E08A62]">Tools</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {studioTools.map((s) => <span key={s} className="rounded-md bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F8F5F1]">{s}</span>)}
            </div>
          </Reveal>

          <Reveal y={24} delay={0.1} className="border-b border-white/10 px-5 py-12 md:px-10 lg:border-b-0 lg:border-r">
            <h2 className="font-display text-xl font-bold uppercase tracking-[-0.01em] text-[#F8F5F1]">Work process</h2>
            <ol className="pf-steps mt-6">
              {STEPS.map(({ icon: Icon, t, d }, i) => (
                <li key={t} className="relative flex gap-4 pb-5 last:pb-0">
                  <span className="w-6 pt-2.5 font-display text-xs font-bold tabular-nums text-[#D2643E]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pf-step-dot"><Icon className="h-4 w-4" /></span>
                  <div className="pt-1">
                    <p className="text-sm font-bold uppercase tracking-[0.1em] text-[#E08A62]">{t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#CFC4BA]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal y={24} delay={0.2} className="pf-note relative flex flex-col justify-between overflow-hidden px-7 py-12 md:px-10">
            <span className="font-display text-7xl font-bold leading-none text-[#171412]/25" aria-hidden>&ldquo;</span>
            <p className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-snug tracking-[-0.02em] text-[#171412]">
              Your business should look trustworthy from the very first moment someone sees it.
            </p>
            <div className="mt-8">
              <p className="pf-sign">Vamsi</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#171412]/70">Why TrustNova exists</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Concept sites */}
      <section className="w-full border-t border-white/10 py-14 md:py-20">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <Reveal y={24} className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold uppercase tracking-[-0.03em] text-[#F8F5F1]">Concept websites</h2>
              <p className="mt-2 max-w-lg text-sm text-[#CFC4BA]">Sample sites we designed to show how we would build for each trade. These are concepts, not client work.</p>
            </div>
            <Link href="/industries" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#F8F5F1] hover:text-[#E08A62]">
              All {industryCards.length} industries <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="pf-strip -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
            {concepts.map((p, i) => (
              <Reveal key={p.id} y={24} delay={i * 0.06} className="w-[72vw] shrink-0 snap-start md:w-auto">
                <Link href="/industries" className="group block">
                  <div className="pf-shot relative aspect-[4/5] overflow-hidden">
                    <Image src={`/industries/${p.industryId}.webp`} alt={p.imageAlt} fill sizes="(max-width: 768px) 72vw, 19vw" className="object-cover object-left-top transition-transform duration-[1.2s] group-hover:scale-[1.05]" />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0E0C0B]/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F8F5F1]">Concept</span>
                  </div>
                  <p className="mt-3 font-display text-sm font-bold uppercase text-[#F8F5F1] group-hover:text-[#E08A62]">{p.title}</p>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#9C9189]">{p.category}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="w-full border-t border-white/10">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[1fr_1fr_1.1fr]">
          <Reveal y={24}>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#F8F5F1]">Let&apos;s work<br /><span className="text-[#E08A62]">together</span></h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#CFC4BA]">Taking new projects now. Tell me about your business and I&apos;ll reply with ideas and one fixed quote.</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="sv-btn mt-7 inline-flex items-center gap-2">Start a project <ArrowUpRight className="h-4 w-4" /></a>
          </Reveal>
          <Reveal y={24} delay={0.1}>
            <ul className="space-y-3">
              {[
                { I: Mail, t: EMAIL, h: `mailto:${EMAIL}` },
                { I: MessageCircle, t: PHONE, h: WHATSAPP_URL },
                { I: Globe, t: "trustnova.in", h: "/" },
                { I: MapPin, t: "Hyderabad, India", h: "" },
              ].map(({ I, t, h }) => {
                const inner = (<><span className="pf-ic"><I className="h-4 w-4" /></span><span>{t}</span></>);
                return (
                  <li key={t}>
                    {h ? <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex min-h-[44px] items-center gap-4 text-[15px] text-[#F8F5F1] hover:text-[#E08A62]">{inner}</a>
                      : <span className="flex min-h-[44px] items-center gap-4 text-[15px] text-[#F8F5F1]">{inner}</span>}
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal y={30} delay={0.2} className="relative">
            <div className="pf-laptop">
              <div className="pf-laptop-screen">
                <Image src="/services/emblem.webp" alt="" width={691} height={725} className="sv-blend absolute right-[-6%] top-1/2 h-[120%] w-auto -translate-y-1/2 opacity-90" />
                <p className="relative z-10 font-display text-[clamp(1rem,1.8vw,1.5rem)] font-bold uppercase leading-[1] text-[#F8F5F1]">Brand.<br />Web.<br /><span className="text-[#E08A62]">Growth.</span></p>
              </div>
              <div className="pf-laptop-base" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
