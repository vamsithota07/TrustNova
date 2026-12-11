"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import RevealStagger from "@/components/motion/RevealStagger";
import { EMAIL, WHATSAPP_URL } from "@/lib/constants";
import { featuredProjects } from "@/lib/portfolio";
import WordsInView from "@/components/preview/WordsInView";

/* Dark restyled sections for /preview, using the live site's real copy and projects. */

const SERVICES = [
  {
    n: "01",
    title: "Logo Design",
    line: "A logo people remember, built from your story.",
    href: "/services/logo-design-hyderabad",
    bullets: [
      "3 unique initial concepts",
      "Unlimited refinements",
      "Colour palette and font pairing",
      "Every file format: PNG, JPG, SVG, PDF, AI",
      "Social media and monochrome versions",
    ],
  },
  {
    n: "02",
    title: "Brand Identity",
    line: "One look, everywhere your customers see you.",
    href: "/services/brand-identity-design",
    bullets: [
      "Everything in logo design",
      "Business cards and letterhead",
      "Email signature and WhatsApp banner",
      "Social media post templates",
      "Brand style guide (10-15 page PDF)",
    ],
  },
  {
    n: "03",
    title: "Website Design & Development",
    line: "A website that turns visitors into enquiries.",
    href: "/services/website-design-hyderabad",
    bullets: [
      "Custom, mobile-first design",
      "Up to 8 pages",
      "Contact form and WhatsApp click-to-chat",
      "Basic SEO and Google Analytics",
      "Live in 2-4 weeks",
    ],
  },
  {
    n: "04",
    title: "Launch & Website Care",
    line: "We handle the tech. You open for business.",
    href: "/services/website-design-hyderabad",
    bullets: [
      "Domain, DNS and hosting setup (in your name)",
      "SSL, speed and device testing",
      "30 days of support after launch",
      "Optional monthly care: updates, backups, uptime checks",
      "Monthly traffic report",
    ],
  },
  {
    n: "05",
    title: "Digital Marketing",
    line: "Then we help the right people find you.",
    href: "/services/digital-marketing-hyderabad",
    bullets: [
      "SEO and Google Business Profile",
      "Social media content and reels",
      "Google and Meta ads",
      "A monthly growth plan",
      "Clear monthly reports",
    ],
  },
];

const REASONS = [
  {
    title: "India-Focused Design",
    description: "Work that resonates locally and meets global standards.",
  },
  {
    title: "You Own Everything",
    description: "100% ownership of all files and code. No lock-ins. No recurring licence fees.",
  },
  {
    title: "Fast Turnaround",
    description: "Logo concepts in 3-5 days. Full websites in 2-4 weeks.",
  },
  {
    title: "No Revision Limits",
    description: "We refine until your brand feels exactly right.",
  },
  {
    title: "Direct Communication",
    description: "Work directly with our lead designer. No handoffs. No middlemen. No miscommunication.",
  },
  {
    title: "Honest Pricing",
    description: "One fixed quote, explained up front. No hidden charges, ever.",
  },
];

const STEPS = [
  {
    title: "A short brief",
    text: "A call or WhatsApp chat about your business, your customers and what you want to achieve. It is free and there is no obligation.",
  },
  {
    title: "Concepts and a fixed quote",
    text: "You get a clear price before anything starts, then first concepts or a page plan to react to.",
  },
  {
    title: "Refine together",
    text: "We adjust the work until it feels right, with unlimited revisions. You talk directly to the lead designer, not a middleman.",
  },
  {
    title: "Launch and handover",
    text: "We handle the launch and hand over every file and all the code. Websites include 30 days of support after going live.",
  },
];

const CLIENTS = [
  { name: "Milletio Global Grain" },
  { name: "Vistix Engineers", where: "Hyderabad" },
  { name: "Asian Speciality Medical Centre", where: "Oman" },
];

/* Same questions as the live homepage HomeGuide. */
const FAQS = [
  {
    q: "How much does a logo or website cost?",
    a: "Every project is different, so we don't use a fixed price list. After a short free consultation you get one fixed quote for exactly what you need, explained clearly, with no hidden charges. Digital marketing is a monthly plan scoped to your goals.",
  },
  {
    q: "How long does a website take?",
    a: "A full website is typically live in 2-4 weeks, depending on how quickly content and feedback come in. Logo concepts are ready in 3-5 days.",
  },
  {
    q: "Do I own the logo, files and website code?",
    a: "Yes. You own 100% of everything we create: every logo file, the brand assets and the website code. Your domain and hosting are bought in your name, so they stay yours.",
  },
  {
    q: "How many revisions do I get?",
    a: "Unlimited. We keep refining until you are happy with the result.",
  },
  {
    q: "Do you only work with businesses in India?",
    a: "No. We are based in Hyderabad, India, and work with businesses anywhere in the world. Most of the work happens over calls and WhatsApp, so location is never a problem.",
  },
  {
    q: "What do I need to get started?",
    a: "Just a few minutes to tell us about your business. Message us on WhatsApp at +91 97031 12234 or use the contact page, and we will set up a free consultation.",
  },
];

function SectionTitle({
  eyebrow,
  heading,
  subtext,
}: {
  eyebrow: string;
  heading: string;
  subtext?: string;
}) {
  return (
    <Reveal y={24} duration={0.9} className="relative z-10 mb-12 max-w-3xl md:mb-16">
      <p className="preview-eyebrow mb-4">{eyebrow}</p>
      <WordsInView text={heading} className="preview-heading text-[clamp(2rem,4.5vw,3.75rem)]" />
      {subtext && <p className="preview-body mt-5 text-base md:text-lg">{subtext}</p>}
    </Reveal>
  );
}

export default function PreviewContent() {
  return (
    <>
      {/* Services */}
      <section id="services" className="preview-section preview-section-glow">
        <div className="preview-wrap relative z-10">
          <SectionTitle
            eyebrow="Services"
            heading="Logo, branding, websites and digital marketing"
            subtext="Five services that work on their own or together, from the first sketch of your logo to the customers who find you on Google. Every project gets one fixed quote after a free consultation."
          />
          {/* five cards, no gap: two wide on top, three below (tablets: 2 + 2 + 1 full width) */}
          <RevealStagger stagger={0.1} y={24} className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6 min-w-0">
            {SERVICES.map((s, i) => (
              <article
                key={s.n}
                data-reveal-item
                className={`preview-surface flex min-w-0 flex-col rounded-2xl p-7 md:p-9 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === SERVICES.length - 1 && SERVICES.length % 2 ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                <span className="text-xs font-semibold tabular-nums" style={{ color: "rgba(248,245,241,0.35)" }}>
                  {s.n} / 05
                </span>
                <h3 className="preview-heading mt-5 text-2xl md:text-3xl">{s.title}</h3>
                <p className="preview-body mt-2">{s.line}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-sm md:text-[15px]" style={{ color: "#CFC4BA" }}>
                      <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#D07A5A" }} strokeWidth={2} />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.href}
                  className="mt-8 inline-flex min-h-[44px] items-center text-sm font-semibold"
                  style={{ color: "#F8F5F1" }}
                >
                  See what is included →
                </Link>
              </article>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Recent work */}
      <section id="recent-work" className="preview-section preview-section-glow">
        <div className="preview-wrap relative z-10">
          <SectionTitle
            eyebrow="Recent Work"
            heading="Real projects for real businesses"
            subtext="A few of the brands, websites and campaigns we've built recently. Each one started with a short brief and a fixed quote."
          />
          <RevealStagger stagger={0.12} y={24} className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8 min-w-0 items-stretch">
            {featuredProjects.map((p) => {
              const inner = (
                <>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl" style={{ background: "#171412" }}>
                    {p.image && (
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        fill
                        sizes="(max-width: 768px) 92vw, 33vw"
                        className="pv-work-img object-cover object-top"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <span className="preview-eyebrow mb-3">{p.category}</span>
                    <h3 className="preview-heading mb-3 flex items-start justify-between gap-3 text-xl lg:text-2xl">
                      {p.title}
                      {p.href && (
                        <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: "#CFC4BA" }} />
                      )}
                    </h3>
                    <p className="preview-body flex-1 text-sm">{p.description}</p>
                  </div>
                </>
              );
              const cls =
                "group pv-work preview-surface overflow-hidden min-w-0 h-full flex flex-col rounded-2xl";
              return p.href ? (
                <a
                  key={p.id}
                  data-reveal-item
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                  aria-label={`${p.title}: see the live site`}
                >
                  {inner}
                </a>
              ) : (
                <article key={p.id} data-reveal-item className={cls}>
                  {inner}
                </article>
              );
            })}
          </RevealStagger>
          <Reveal y={24} className="mt-10 md:mt-12 flex flex-col items-center gap-5 md:flex-row md:justify-between rounded-2xl preview-surface px-6 py-5 md:px-8">
            <p className="text-sm text-center md:text-left" style={{ color: "#CFC4BA" }}>
              <span className="font-semibold" style={{ color: "#F8F5F1" }}>
                Trusted by businesses in India and Oman:{" "}
              </span>
              {CLIENTS.map((c, i) => (
                <span key={c.name}>
                  {c.name}
                  {c.where && <span style={{ color: "rgba(207,196,186,0.65)" }}> ({c.where})</span>}
                  {i < CLIENTS.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold"
              style={{ color: "#F8F5F1" }}
            >
              See all our work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="preview-section preview-section-glow">
        <div className="preview-wrap relative z-10">
          <SectionTitle eyebrow="Why TrustNova" heading="Six reasons to choose us" />
          <RevealStagger stagger={0.08} y={24} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5 min-w-0">
            {REASONS.map((reason) => (
              <div key={reason.title} data-reveal-item className="preview-surface rounded-2xl border-l-2 p-6 md:p-8" style={{ borderLeftColor: "#B5482A" }}>
                <h3 className="preview-heading text-lg md:text-xl">{reason.title}</h3>
                <p className="preview-body mt-3 text-sm md:text-base">{reason.description}</p>
              </div>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="preview-section preview-section-glow">
        <div className="preview-wrap relative z-10">
          <SectionTitle eyebrow="How it works" heading="From first message to launch" />
          <RevealStagger stagger={0.12} y={24} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 lg:grid-cols-4 min-w-0">
            {STEPS.map((step, i) => (
              <div key={step.title} data-reveal-item className="preview-surface rounded-2xl p-7 md:p-8 min-w-0">
                <span className="text-[11px] font-semibold tabular-nums" style={{ color: "rgba(248,245,241,0.35)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="preview-heading mt-4 text-xl">{step.title}</h3>
                <p className="preview-body mt-3 text-sm">{step.text}</p>
              </div>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* FAQ (testimonials skipped: none in lib/testimonials.ts) */}
      <section id="faq" className="preview-section preview-section-glow">
        <div className="preview-wrap relative z-10 max-w-3xl mx-auto">
          <SectionTitle eyebrow="Questions" heading="Before you get in touch" />
          <RevealStagger stagger={0.08} y={24} className="space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                data-reveal-item
                className="preview-surface group rounded-2xl p-6 md:p-7"
              >
                <summary
                  className="preview-heading flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-lg"
                >
                  {f.q}
                  <span className="transition-transform group-open:rotate-45" style={{ color: "#D07A5A" }} aria-hidden>
                    +
                  </span>
                </summary>
                <p className="preview-body mt-4 text-sm md:text-base">{f.a}</p>
              </details>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Contact / WhatsApp */}
      <section id="contact" className="preview-section preview-section-glow">
        <div className="preview-wrap relative z-10">
          <Reveal y={24} duration={0.9} className="mx-auto max-w-3xl text-center">
            <p className="preview-eyebrow mb-4">Contact</p>
            <WordsInView text="Ready when you are" className="preview-heading text-[clamp(2.2rem,5vw,4rem)]" />
            <p className="preview-body mx-auto mt-5 max-w-xl text-base md:text-lg">
              Message us on WhatsApp for a free consultation, or email the studio. Based in Hyderabad, working with clients worldwide.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="preview-btn-primary">
                Chat on WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`} className="preview-btn-secondary">
                {EMAIL}
              </a>
            </div>
            <p className="mt-8 text-sm" style={{ color: "rgba(207,196,186,0.75)" }}>
              Phone / WhatsApp:{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold" style={{ color: "#F8F5F1" }}>
                +91 97031 12234
              </a>
            </p>
          </Reveal>
        </div>
      </section>

    </>
  );
}
