import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import IndustryExplorer from "@/components/industries/IndustryExplorer";
import { industryCards, industryCategories } from "@/lib/industries";
import { WHATSAPP_URL } from "@/lib/constants";

/* Industries page, dark theme. The hero is a stack of our real concept sites, held up by orange cables; then a
   dark band that annotates one concept like a blueprint; then the explorer; then an orange slab to close. */

const STACK = ["restaurant", "clinic", "jewellery", "real-estate", "gym"];

const CALLOUTS = [
  { x: "8%", y: "18%", t: "Menu people can read on a phone" },
  { x: "56%", y: "8%", t: "Table booking in one tap" },
  { x: "62%", y: "70%", t: "WhatsApp button on every page" },
  { x: "10%", y: "74%", t: "Photos that load fast" },
];

export default function IndustriesShowcase() {
  const total = industryCards.length;
  return (
    <>
      {/* Hero */}
      <section className="relative w-full overflow-hidden pb-16 md:pb-24">
        <div className="ab-glow" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative z-10">
            <p className="sv-in flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C9189]" style={{ animationDelay: "0s" }}>
              <span>Built for your trade</span><span className="h-px w-10 bg-white/20" /><span className="text-[#E08A62]">/ 01</span>
            </p>
            <h1 className="sv-in mt-6 font-display font-bold uppercase leading-[0.92] tracking-[-0.045em] text-[clamp(2.6rem,6.4vw,5.6rem)]" style={{ animationDelay: ".1s" }}>
              <span className="text-[#F8F5F1]">Websites</span><br />
              <span className="text-[#F8F5F1]">that fit</span><br />
              <span className="in-outline">every trade</span>
            </h1>
            <p className="sv-in mt-6 max-w-md text-[15px] leading-relaxed text-[#CFC4BA] md:text-base" style={{ animationDelay: ".2s" }}>
              A restaurant needs a menu and table booking. A clinic needs appointments. A jeweller needs a gallery that sparkles.
              We designed a concept website for {total} trades to show how we would build yours.
            </p>
            <div className="sv-in mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: ".3s" }}>
              <a href="#explore" className="sv-btn inline-flex items-center gap-2">Find your industry <ArrowUpRight className="h-4 w-4" /></a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="sv-btn-ghost inline-flex items-center">Chat on WhatsApp</a>
            </div>
          </div>

          <div className="sv-in relative" style={{ animationDelay: ".25s" }} aria-hidden>
            <div className="in-rig">
              <svg className="in-cables" viewBox="0 0 600 560" preserveAspectRatio="none">
                <path d="M-40 40 C 120 90, 160 150, 230 210" />
                <path d="M640 10 C 520 80, 470 140, 400 190" />
                <path d="M650 520 C 540 470, 470 420, 410 380" />
                <path d="M-30 560 C 90 480, 150 430, 210 390" />
                <path d="M300 -40 C 300 60, 300 120, 300 170" />
              </svg>
              <div className="in-stack">
                {STACK.map((s, i) => (
                  <div key={s} className="in-card" style={{ ["--i" as string]: i }}>
                    <Image src={`/industries/${s}.webp`} alt={i === STACK.length - 1 ? `Concept website design for a ${s.replace("-", " ")} business` : ""} width={960} height={600} priority={i === STACK.length - 1} className="h-auto w-full" />
                  </div>
                ))}
              </div>
            </div>
            <p className="absolute bottom-0 right-0 text-right text-[10px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-[#9C9189]">
              {total} concept sites<br />one studio
            </p>
          </div>
        </div>
      </section>

      {/* Blueprint band */}
      <section className="w-full px-5 md:px-10">
        <div className="in-band mx-auto grid max-w-[1400px] grid-cols-1 overflow-hidden lg:grid-cols-[0.8fr_1.4fr_0.55fr]">
          <Reveal y={24} className="flex flex-col justify-between gap-8 p-7 md:p-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C9189]"><span className="text-[#E08A62]">/ 02</span> &nbsp; How we think</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#F8F5F1]">Every detail<br />has a job</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#CFC4BA]">
                Before we design a single page, we ask what your customer is trying to do. For a restaurant that is reading the menu and booking a table, on a phone, in under a minute.
              </p>
            </div>
            <Link href="/services" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#F8F5F1] hover:text-[#E08A62]">Our services <ArrowUpRight className="h-4 w-4" /></Link>
          </Reveal>

          <div className="in-blueprint relative min-h-[320px] md:min-h-[420px]">
            <Image src="/industries/restaurant.webp" alt="Concept website for a restaurant, annotated" fill sizes="(max-width: 1024px) 92vw, 50vw" className="object-cover object-top opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141110] via-transparent to-[#141110]/70" />
            {CALLOUTS.map((c, i) => (
              <span key={c.t} className="in-callout" style={{ left: c.x, top: c.y, animationDelay: `${i * 0.9}s` }}>
                <i />{c.t}
              </span>
            ))}
            <span className="absolute bottom-3 left-4 font-mono text-[10px] text-[#9C9189]">concept / restaurant</span>
          </div>

          <div className="grid grid-cols-2 border-t border-white/10 lg:grid-cols-1 lg:border-l lg:border-t-0">
            {[
              [String(total), "concept websites"],
              [String(industryCategories.length), "industry groups"],
              ["2-4", "weeks to launch yours"],
              ["100%", "yours to keep"],
            ].map(([b, l]) => (
              <div key={l} className="border-b border-white/10 p-6 last:border-b-0 lg:p-7">
                <p className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-none tracking-[-0.04em] text-[#F8F5F1]">{b}</p>
                <p className="mt-2 text-xs text-[#9C9189]">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section id="explore" className="w-full scroll-mt-28 py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <Reveal y={24} className="mb-10 grid grid-cols-1 items-end gap-6 md:mb-14 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C9189]"><span className="text-[#E08A62]">/ 03</span> &nbsp; Pick your trade</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.8rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#F8F5F1]">
                {total} trades,<br /><span className="in-outline">{total} different sites</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#CFC4BA] lg:justify-self-end">
              Choose your industry to see its concept website, the pages it needs and the one feature that matters most. Open any of them to look around.
            </p>
          </Reveal>
          <IndustryExplorer />
        </div>
      </section>

      {/* Closing slab */}
      <section className="w-full px-5 pb-20 md:px-10 md:pb-28">
        <Reveal y={30} className="in-slab relative mx-auto grid max-w-[1400px] grid-cols-1 overflow-hidden md:grid-cols-[1.2fr_1fr]">
          <div className="relative z-10 p-8 md:p-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171412]/60">/ 04 &nbsp; Any business</p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.8rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#171412]">
              Don&apos;t see<br />your trade?
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#2A1C16] md:text-base">
              We design for any business. Tell us what you do and who your customers are, and we&apos;ll plan the pages with you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="in-btn-dark inline-flex items-center gap-2">Chat on WhatsApp <ArrowUpRight className="h-4 w-4" /></a>
              <Link href="/portfolio" className="inline-flex min-h-[44px] items-center px-2 text-sm font-bold text-[#171412] underline-offset-4 hover:underline">See our client work</Link>
            </div>
          </div>
          <div className="relative hidden min-h-[320px] md:block" aria-hidden>
            <div className="in-slab-stack">
              {["hotel", "salon", "architect"].map((s, i) => (
                <div key={s} className="in-slab-card" style={{ ["--i" as string]: i }}>
                  <Image src={`/industries/${s}.webp`} alt="" width={960} height={600} className="h-auto w-full" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
