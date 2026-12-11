import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { WHATSAPP_URL } from "@/lib/constants";

/* About page, dark theme. Huge thin headline with the emblem floating through it, the story with true numbers,
   a bento of how we work, the businesses we have worked with, and a closing invitation. */

const STATS = [
  { big: "3", label: "live brand and web projects" },
  { big: "20+", label: "industry concept designs" },
  { big: "2", label: "countries, India and Oman" },
];

const CLIENTS = [
  { name: "Milletio Global Grain", what: "Brand, Amazon, Flipkart and Shopify stores, marketing", where: "India" },
  { name: "Vistix Engineers", what: "Website", where: "Hyderabad" },
  { name: "Asian Speciality Medical Centre", what: "Website", where: "Oman" },
];

export default function AboutShowcase() {
  return (
    <>
      {/* Hero */}
      <section className="ab-hero relative w-full overflow-hidden pb-16 md:pb-24">
        <div className="ab-glow" aria-hidden />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <h1 className="ab-display relative z-10" aria-label="The brand, web and growth studio">
            <span className="sv-in block text-left" style={{ animationDelay: "0s" }}>The brand,</span>
            <span className="sv-in block text-center" style={{ animationDelay: ".12s" }}>web &amp; growth</span>
            <span className="sv-in block text-right" style={{ animationDelay: ".24s" }}><span className="ab-ember">studio.</span></span>
          </h1>
          <div className="ab-orb sv-in pointer-events-none" style={{ animationDelay: ".3s" }} aria-hidden>
            <Image src="/services/emblem.webp" alt="" width={691} height={725} priority className="sv-float sv-blend h-auto w-full" />
          </div>

          <div className="sv-in relative z-10 mt-10 flex justify-end md:mt-14" style={{ animationDelay: ".45s" }}>
            <div className="max-w-[420px]">
              <p className="text-[15px] leading-relaxed text-[#CFC4BA] md:text-base">
                TrustNova designs logos and brand identities, builds websites and runs digital marketing for small and growing businesses,
                from Hyderabad to anywhere in the world.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <Link href="/contact" className="sv-btn inline-flex items-center">Talk to us</Link>
                <Link href="/contact" aria-label="Contact TrustNova" className="ab-round"><ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="relative w-full py-16 md:py-24">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
          <Reveal y={30}>
            <h2 className="ab-title">About</h2>
            <p className="mt-8 text-[15px] leading-relaxed text-[#CFC4BA] md:text-lg">
              We started with one idea: your business should look trustworthy from the very first moment someone sees it. Your logo,
              your website, your posts and your Google listing should all feel like the same business, and all of them should bring you enquiries.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#CFC4BA] md:text-lg">
              You work directly with the person designing your work, over calls and WhatsApp, from the first sketch to launch day and after.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Image src="/avatar.png" alt="Vamsi Thota" width={72} height={72} className="h-[72px] w-[72px] rounded-full bg-[#1F1A17] object-cover" />
              <div>
                <p className="font-display font-bold text-[#F8F5F1]">Vamsi Thota</p>
                <p className="text-sm text-[#9C9189]">Founder, TrustNova</p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm text-[#E08A62] hover:text-[#F2A36B]">
                  Message me on WhatsApp: +91 97031 12234
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal y={30} delay={0.15} className="relative flex flex-col justify-end">
            <div className="ab-orb-small" aria-hidden>
              <Image src="/logo.png" alt="" width={220} height={220} className="sv-float h-auto w-full" />
            </div>
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-[clamp(2.4rem,5vw,4rem)] font-normal leading-none tracking-[-0.04em] text-[#F8F5F1]">{s.big}</p>
                  <p className="mt-3 text-sm text-[#9C9189]">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How we work */}
      <section className="relative w-full py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <Reveal y={30} className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
            <div>
              <h2 className="ab-title">How we work</h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#CFC4BA]">Six promises every project gets, whether it is one logo or a full brand, website and marketing plan.</p>
            </div>
            <Link href="/services" className="flex items-center gap-2">
              <span className="sv-btn-ghost inline-flex items-center">Our services</span>
              <span className="ab-round"><ArrowUpRight className="h-4 w-4" /></span>
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            <Reveal y={30} className="ab-card ab-card-light md:row-span-2">
              <span className="ab-num">01</span>
              <div className="mt-auto">
                <Image src="/avatar.png" alt="" width={64} height={64} className="mb-5 h-16 w-16 rounded-full bg-[#E9E1D8] object-cover" />
                <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#171412]">You talk to the designer</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3A322D]">No account managers or handoffs. The person designing your work is the person you message on WhatsApp.</p>
              </div>
            </Reveal>
            {[
              ["02", "You own everything", "Every file and every line of code is yours. No lock-in and no licence fees."],
              ["03", "Fast turnaround", "Logo concepts in 3-5 days. Full websites live in 2-4 weeks."],
              ["04", "Refined until right", "Unlimited refinements on your logo until it feels exactly like your business."],
              ["05", "One fixed quote", "A clear price before anything starts, explained up front. No hidden charges."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} y={30} delay={0.08 * (i + 1)} className="ab-card">
                <span className="ab-num">{n}</span>
                <div className="mt-auto">
                  <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-[#F8F5F1]">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#CFC4BA]">{d}</p>
                </div>
              </Reveal>
            ))}
            <Reveal y={30} delay={0.1} className="ab-card md:col-span-2">
              <span className="ab-num">06</span>
              <div className="mt-auto">
                <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-[#F8F5F1]">Local roots, global standards</h3>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#CFC4BA]">We understand how small businesses in India actually win customers, and we design to the standard of the best studios anywhere.</p>
              </div>
            </Reveal>
            <Reveal y={30} delay={0.2} className="ab-card ab-card-image relative overflow-hidden p-0">
              <Image src="/services/emblem.webp" alt="The TrustNova emblem" fill sizes="(max-width: 768px) 92vw, 30vw" className="sv-blend object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="relative w-full py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <Reveal y={30}><h2 className="ab-title">Worked with</h2></Reveal>
          <ul className="mt-10 border-t border-white/10">
            {CLIENTS.map((c, i) => (
              <Reveal key={c.name} as="li" y={20} delay={0.08 * i} className="ab-row">
                <span className="font-display text-[clamp(1.4rem,3.2vw,2.6rem)] tracking-[-0.03em]">{c.name}</span>
                <span className="text-right text-sm text-[#9C9189] md:text-base">{c.what} · {c.where}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal y={20} className="mt-8">
            <Link href="/portfolio" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#E08A62] hover:text-[#F2A36B]">
              See the work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Closing invitation */}
      <section className="relative w-full overflow-hidden px-5 py-20 md:px-10 md:py-32">
        <div className="ab-glow ab-glow-end" aria-hidden />
        <Reveal y={30} className="relative mx-auto max-w-[1100px] text-center">
          <h2 className="ab-display ab-display-sm">
            A free first call
            <br />
            <span className="ab-ember">for new clients</span>
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-[15px] leading-relaxed text-[#CFC4BA] md:text-base">
            Tell us about your business on WhatsApp. We reply with ideas, not a sales pitch, and every project gets one fixed quote.
          </p>
          <div className="mt-8 flex items-center justify-center gap-2">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="sv-btn inline-flex items-center">Chat on WhatsApp</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="ab-round"><ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
