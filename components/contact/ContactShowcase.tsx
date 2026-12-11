"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { EMAIL, PHONE, WHATSAPP_URL, socialLinks } from "@/lib/constants";

/* Contact page, dark theme. A giant "Contact us", the social links under it, then get in touch beside the form,
   then where we work and how fast we reply. The form posts to /api/contact exactly as before. */

const SERVICES = [
  "Logo Design & Brand Identity",
  "Website Design & Development",
  "Online store (Shopify, Amazon, Flipkart)",
  "Digital Marketing & Growth",
  "Full Brand + Website Bundle",
  "Not sure yet, need guidance",
];

const SOCIAL = [
  { label: "Instagram", href: socialLinks.instagram },
  { label: "LinkedIn", href: socialLinks.linkedin },
  { label: "YouTube", href: socialLinks.youtube },
  { label: "X", href: socialLinks.x },
];

type Form = { name: string; email: string; phone: string; service: string; message: string };
const EMPTY: Form = { name: "", email: "", phone: "", service: SERVICES[0], message: "" };
type State = "idle" | "loading" | "success" | "error";

export default function ContactShowcase() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const set = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          service: form.service,
          budget: "",
          message: form.message.trim(),
          source: "Contact Page",
        }),
      });
      const out = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !out.success) {
        setError(res.status === 503
          ? `The form is not set up yet. Please email ${EMAIL} or message us on WhatsApp.`
          : out.error || "Could not send your message. Please try again.");
        setState("error");
        return;
      }
      setState("success");
    } catch {
      setError("Could not send your message. Please try again.");
      setState("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative w-full overflow-hidden">
        <div className="ct-glow" aria-hidden />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <Link href="/" className="sv-in inline-flex min-h-[44px] items-center gap-2 text-sm text-[#CFC4BA] hover:text-[#E08A62]">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
          <h1 className="ct-giant sv-in" style={{ animationDelay: ".08s" }}>Contact us</h1>
          <nav aria-label="TrustNova on social media" className="sv-in mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-x-10 gap-y-3 md:justify-around" style={{ animationDelay: ".2s" }}>
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="ct-social">{s.label}</a>
            ))}
          </nav>
        </div>
      </section>

      {/* Get in touch + form */}
      <section className="w-full">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <div className="mt-12 grid grid-cols-1 gap-12 border-t border-white/12 pt-12 md:mt-16 md:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="sv-in" style={{ animationDelay: ".3s" }}>
              <h2 className="ct-h2">Get in touch</h2>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#CFC4BA]">
                Have a project in mind, or not sure where to start? Tell us about your business and we&apos;ll reply with ideas and one fixed quote.
              </p>
              <ul className="mt-10 space-y-6">
                <li><a href={`mailto:${EMAIL}`} className="ct-line"><Mail className="h-5 w-5" />{EMAIL}</a></li>
                <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ct-line"><MessageCircle className="h-5 w-5" />{PHONE} <span className="ct-tag">WhatsApp</span></a></li>
                <li><span className="ct-line"><MapPin className="h-5 w-5" />Hyderabad, India</span></li>
                <li><span className="ct-line"><Clock className="h-5 w-5" />Mon to Sat, 9 AM to 7 PM IST</span></li>
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="sv-btn mt-10 inline-flex items-center gap-2">
                Rather chat? Open WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="sv-in" style={{ animationDelay: ".4s" }}>
              <h2 className="ct-h2">Send us a message</h2>
              {state === "success" ? (
                <div className="mt-6 rounded-2xl border border-[#D2643E]/40 bg-[#D2643E]/10 px-6 py-10 text-center">
                  <CheckCircle className="mx-auto h-10 w-10 text-[#E08A62]" strokeWidth={1.75} />
                  <p className="mt-4 font-display text-xl font-bold text-[#F8F5F1]">Message received</p>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#CFC4BA]">
                    Thank you, {form.name.split(" ")[0] || "there"}. We&apos;ll reply to <span className="text-[#F8F5F1]">{form.email}</span> within one business day.
                  </p>
                  <button type="button" onClick={() => { setForm(EMPTY); setState("idle"); }} className="mt-6 min-h-[44px] text-sm text-[#9C9189] hover:text-[#E08A62]">Send another message</button>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block"><span className="ct-label">Full name *</span>
                      <input required autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" className="ct-input" /></label>
                    <label className="block"><span className="ct-label">Email address *</span>
                      <input required type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@company.com" className="ct-input" /></label>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block"><span className="ct-label">Phone or WhatsApp *</span>
                      <input required type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" className="ct-input" /></label>
                    <label className="block"><span className="ct-label">What do you need? *</span>
                      <select required value={form.service} onChange={(e) => set("service", e.target.value)} className="ct-input cursor-pointer">
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select></label>
                  </div>
                  <label className="block"><span className="ct-label">Message *</span>
                    <textarea required rows={6} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell us about your business and what you want to achieve..." className="ct-input min-h-[150px] resize-y" /></label>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button type="submit" disabled={state === "loading"} className="ct-send">
                      {state === "loading" ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> Sending</> : <>Send message <ArrowRight className="h-4 w-4" /></>}
                    </button>
                    <span className="text-xs text-[#9C9189]">We reply within one business day.</span>
                  </div>
                  {state === "error" && error && <p className="text-sm text-[#F08A7A]">{error}</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Where we work + help */}
      <section className="w-full pb-20 md:pb-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-white/12 pt-12 md:mt-20 md:grid-cols-2 md:pt-16 lg:gap-20">
            <div>
              <h2 className="ct-h2">Where we work</h2>
              <div className="mt-6 grid grid-cols-2 gap-6">
                <div><p className="text-sm font-bold text-[#E08A62]">Hyderabad</p><p className="mt-1 text-sm leading-relaxed text-[#CFC4BA]">Our base in Telangana, India, working with local businesses.</p></div>
                <div><p className="text-sm font-bold text-[#E08A62]">Remote</p><p className="mt-1 text-sm leading-relaxed text-[#CFC4BA]">We work with businesses anywhere, over calls and WhatsApp.</p></div>
              </div>
              <div className="ct-pic mt-8"><Image src="/services/contact-world.webp" alt="A glass globe with orange light trails from Hyderabad to clients around the world" fill unoptimized loading="eager" className="object-cover" /></div>
            </div>
            <div>
              <h2 className="ct-h2">We&apos;re here to help</h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#CFC4BA]">
                We reply within one business day. For the fastest answer, message us on WhatsApp. Every project starts with a free call and gets one fixed quote.
              </p>
              <div className="ct-pic mt-8"><Image src="/services/contact-help.webp" alt="A phone showing a chat conversation, linked to email and a clock" fill unoptimized loading="eager" className="object-cover" /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
