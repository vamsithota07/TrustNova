"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Mail, Sprout, Store, TrendingUp, RefreshCw, Palette, Globe, Package, Wrench, Megaphone, type LucideIcon } from "lucide-react";
import { getRecommendation, getWhatsAppUrl, type Stage, type Need, type Recommendation } from "@/lib/recommend";
import { EMAIL } from "@/lib/constants";

/* Find My Package, dark theme. Two questions shown as a row of numbered cards: the card you point at grows wide and
   shows its picture, the rest stay narrow. The answer opens as one big card. Logic is lib/recommend.ts, unchanged. */

type Opt = { id: string; icon: LucideIcon; title: string; line: string; img?: string };

const STAGES: Opt[] = [
  { id: "starting", icon: Sprout, title: "Just starting out", line: "You have an idea or just registered, and need everything built from scratch." },
  { id: "running", icon: Store, title: "Already running", line: "Your business exists, but the branding looks unprofessional or outdated." },
  { id: "growing", icon: TrendingUp, title: "Growing fast", line: "You are scaling and need a brand that matches your ambition." },
  { id: "rebranding", icon: RefreshCw, title: "Rebranding", line: "You have a brand, but it no longer represents who you are." },
];

const NEEDS: Opt[] = [
  { id: "logo", icon: Palette, title: "Logo and brand identity", line: "A professional logo and look that make you credible.", img: "/services/logo.webp" },
  { id: "website", icon: Globe, title: "A website", line: "A website that brings in enquiries and looks world class.", img: "/services/web.webp" },
  { id: "both", icon: Package, title: "Brand and website", line: "The full package: logo, identity and a complete website.", img: "/services/brand.webp" },
  { id: "maintenance", icon: Wrench, title: "Ongoing support", line: "You have a site and need someone to look after it and grow it.", img: "/services/launch.webp" },
  { id: "digital-marketing", icon: Megaphone, title: "Marketing and growth", line: "More visibility and more enquiries from search, social and ads.", img: "/services/marketing.webp" },
];

const IMG_FOR: Record<string, string> = Object.fromEntries(NEEDS.map((n) => [n.id, n.img!]));

function Row({ options, onPick, picked }: { options: Opt[]; onPick: (id: string) => void; picked: string | null }) {
  const [open, setOpen] = useState(picked ?? options[0].id);
  return (
    <div className="rc-row" onMouseLeave={() => picked && setOpen(picked)}>
      {options.map((o, i) => {
        const isOpen = open === o.id;
        const Icon = o.icon;
        return (
          <button key={o.id} type="button" onClick={() => onPick(o.id)} onMouseEnter={() => setOpen(o.id)} onFocus={() => setOpen(o.id)}
            aria-pressed={picked === o.id} className={`rc-card group ${isOpen ? "is-open" : ""} ${picked === o.id ? "is-picked" : ""}`}>
            {o.img && (
              <span className="rc-pic" aria-hidden>
                <Image src={o.img} alt="" fill unoptimized loading="eager" className="object-cover" />
              </span>
            )}
            <span className="rc-num" aria-hidden>{String(i + 1).padStart(2, "0")}.</span>
            <span className="rc-body">
              <span className="rc-icon"><Icon className="h-4 w-4" strokeWidth={2} /></span>
              <span className="rc-title">{o.title}</span>
              <span className="rc-line">{o.line}</span>
              <span className="rc-go">Choose this <ArrowRight className="h-3.5 w-3.5" /></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function RecommendShowcase() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stage, setStage] = useState<Stage | null>(null);
  const [need, setNeed] = useState<Need | null>(null);
  const [result, setResult] = useState<Recommendation | null>(null);
  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const pickStage = (id: string) => { setStage(id as Stage); setStep(2); top(); };
  const pickNeed = (id: string) => {
    setNeed(id as Need);
    if (stage) setResult(getRecommendation({ stage, need: id as Need }));
    setStep(3); top();
  };
  const restart = () => { setStage(null); setNeed(null); setResult(null); setStep(1); top(); };

  const heads: Record<number, [string, string]> = {
    1: ["Where is your", "business today?"],
    2: ["What do you", "need most?"],
    3: ["Your perfect", "package."],
  };

  return (
    <section className="rc-wrap relative w-full overflow-hidden pb-20 md:pb-28">
      <div className="rc-grid" aria-hidden />
      <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
        {/* step pill + headline */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CFC4BA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E08A62]" /> Find my package &nbsp;·&nbsp; Step {step} of 3
            </p>
            <h1 key={step} className="rc-h1 sv-in mt-6">
              <span className="sr-only">Find my package: </span>{heads[step][0]}<br /><span className="text-[#E08A62]">{heads[step][1]}</span>
            </h1>
          </div>
          <div className="lg:pb-3">
            <p className="max-w-sm text-[15px] leading-relaxed text-[#CFC4BA]">
              {step === 1 && "Answer two quick questions and we'll point you to the right package. Then message us for one fixed quote."}
              {step === 2 && "Pick the one that matters most right now. You can always add more later."}
              {step === 3 && "Based on your answers, this is where we'd start. Every project gets one fixed quote after a free call."}
            </p>
            {step > 1 && (
              <button type="button" onClick={() => { setStep(step === 3 ? 2 : 1); setResult(null); }} className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#F8F5F1] hover:text-[#E08A62]">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            )}
          </div>
        </div>

        {/* progress */}
        <div className="mt-10 flex gap-2" aria-hidden>
          {[1, 2, 3].map((n) => <span key={n} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${n <= step ? "bg-[#D2643E]" : "bg-white/10"}`} />)}
        </div>

        <div key={`s${step}`} className="sv-in mt-8 md:mt-10">
          {step === 1 && <Row options={STAGES} onPick={pickStage} picked={stage} />}
          {step === 2 && <Row options={NEEDS} onPick={pickNeed} picked={need} />}
          {step === 3 && result && (
            <div className="rc-result grid grid-cols-1 overflow-hidden lg:grid-cols-[1fr_1.1fr]">
              <div className="relative min-h-[260px]">
                <Image src={IMG_FOR[need ?? "both"]} alt="" fill unoptimized loading="eager" className="object-cover" />
              </div>
              <div className="p-7 md:p-10">
                <span className="inline-flex rounded-full bg-[#F8F5F1] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#171412]">{result.badge}</span>
                <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F8F5F1]">{result.packageName}</h2>
                {result.price && <p className="mt-3 text-xl font-bold text-[#E08A62]">{result.price}</p>}
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#CFC4BA] md:text-base">{result.description}</p>
                {result.includes.length > 0 && (
                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {result.includes.map((x) => (
                      <li key={x} className="flex gap-2.5 text-sm text-[#CFC4BA]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E08A62]" strokeWidth={2.5} />{x}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={getWhatsAppUrl(result.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="sv-btn inline-flex items-center gap-2">Get my fixed quote on WhatsApp <ArrowRight className="h-4 w-4" /></a>
                  <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${result.packageName}`)}`} className="sv-btn-ghost inline-flex items-center gap-2"><Mail className="h-4 w-4" /> Email us</a>
                </div>
                <button type="button" onClick={restart} className="mt-6 min-h-[44px] text-sm font-semibold text-[#9C9189] hover:text-[#E08A62]">Try different answers</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
