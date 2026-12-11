"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { industryCards, industryCategories } from "@/lib/industries";
import { getMockupHtmlPath } from "@/lib/mockups";
import { WHATSAPP_URL } from "@/lib/constants";

/* The live part of the industries page: pick a trade on the left, its concept website fills the stage on the right
   with the pages it needs and the one feature that trade cannot do without. Every preview is labelled a concept. */

const ask = (name: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(`Hi TrustNova, I'd like a website for my business (${name}).`)}`;

export default function IndustryExplorer() {
  const [id, setId] = useState(industryCards[0].id);
  const stage = useRef<HTMLDivElement>(null);
  const pick = (next: string) => {
    setId(next);
    // on phones the list sits above the preview, so bring the preview into view
    if (window.innerWidth < 1024) stage.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const c = industryCards.find((x) => x.id === id) ?? industryCards[0];
  const n = industryCards.indexOf(c) + 1;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-10">
      {/* the index */}
      <div className="in-index max-h-none overflow-visible lg:max-h-[720px] lg:overflow-y-auto lg:pr-3">
        {industryCategories.map((cat) => (
          <div key={cat} className="mb-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E08A62]">{cat}</p>
            <ul className="flex flex-wrap gap-2 lg:block lg:space-y-1">
              {industryCards.filter((x) => x.category === cat).map((x) => {
                const on = x.id === id;
                return (
                  <li key={x.id}>
                    <button type="button" onClick={() => pick(x.id)} aria-pressed={on}
                      className={`in-pick group flex w-full min-h-[44px] items-center justify-between gap-3 rounded-full px-4 text-left text-sm font-semibold lg:rounded-xl ${on ? "in-pick-on" : ""}`}>
                      <span className="flex items-center gap-3">
                        <span className="hidden w-6 font-display text-xs tabular-nums opacity-50 lg:inline">{String(industryCards.indexOf(x) + 1).padStart(2, "0")}</span>
                        {x.name}
                      </span>
                      <Plus className={`hidden h-4 w-4 shrink-0 transition-transform duration-300 lg:block ${on ? "rotate-45" : "group-hover:rotate-90"}`} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* the stage */}
      <div ref={stage} className="in-stage relative scroll-mt-24" aria-live="polite">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-display text-sm font-bold tabular-nums text-[#E08A62]">{String(n).padStart(2, "0")} / {industryCards.length}</p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9C9189]">{c.category}</p>
        </div>
        <h3 key={`h-${c.id}`} className="in-swap mt-2 font-display text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F8F5F1]">{c.name}</h3>
        <p key={`t-${c.id}`} className="in-swap mt-2 max-w-xl text-[15px] leading-relaxed text-[#CFC4BA] md:text-base">{c.tagline}</p>

        <a href={getMockupHtmlPath(c.id)} target="_blank" rel="noopener" className="in-screen group mt-6 block" aria-label={`Open the ${c.name} concept website`}>
          <div className="sv-bar"><i /><i /><i /><span className="ml-3 truncate text-[11px] text-[#9C9189]">concept / {c.id}</span></div>
          <div className="relative aspect-[16/10] overflow-hidden bg-[#12100E]">
            {/* all 20 shots (about 730 KB in total) load once and stay mounted, so switching trades is instant */}
            {industryCards.map((x) => (
              <Image key={x.id} src={`/industries/${x.id}.webp`} alt={x.id === c.id ? `Concept website design for a ${x.name.toLowerCase()}` : ""}
                fill unoptimized loading="eager" aria-hidden={x.id !== c.id}
                className={`object-cover object-top transition-[opacity,transform] duration-500 group-hover:scale-[1.03] ${x.id === c.id ? "opacity-100" : "opacity-0"}`} />
            ))}
            <span className="absolute left-3 top-3 rounded-full bg-[#0E0C0B]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F8F5F1] backdrop-blur">Concept design</span>
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#F8F5F1] px-4 py-2 text-xs font-bold text-[#171412] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Look around <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </a>

        <div key={`d-${c.id}`} className="in-swap mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="in-cell md:col-span-1">
            <p className="in-cell-k">It needs</p>
            <ul className="mt-3 space-y-2">
              {c.needs.slice(0, 4).map((x) => (
                <li key={x} className="flex gap-2 text-sm text-[#CFC4BA]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E08A62]" strokeWidth={2.5} />{x}</li>
              ))}
            </ul>
          </div>
          <div className="in-cell">
            <p className="in-cell-k">Pages</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.pages.map((p) => <span key={p} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-[#CFC4BA]">{p}</span>)}
            </div>
          </div>
          <div className="in-cell in-cell-hot">
            <p className="in-cell-k text-[#171412]/75">The one feature</p>
            <p className="mt-3 font-display text-lg font-bold leading-tight text-[#171412]">{c.specialFeature.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#3A322D]">{c.specialFeature.description}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={ask(c.name)} target="_blank" rel="noopener noreferrer" className="sv-btn inline-flex items-center gap-2">Get one like this <ArrowUpRight className="h-4 w-4" /></a>
          <a href={getMockupHtmlPath(c.id)} target="_blank" rel="noopener" className="sv-btn-ghost inline-flex items-center gap-2">Open the concept site</a>
        </div>
      </div>
    </div>
  );
}
