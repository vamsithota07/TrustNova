"use client";

import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { EMAIL, PHONE, WHATSAPP_URL } from "@/lib/constants";
import { COUNTRIES, DEFAULT_PHONE_COUNTRY, STATES, country } from "@/lib/places";
import { type Answers, type Field, PHONE_COUNTRY, STEPS, asList, colourCode, isField, isRequired, maxLength, problem, toggle, visible } from "@/lib/website-form";
import Preview, { hasPreview } from "./Previews";
import styles from "./website-form.module.css";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Playfair+Display:wght@500;600&family=Lato&family=Nunito:wght@400;800;900&family=Montserrat:wght@800&family=Open+Sans&family=Lora:wght@600&family=Source+Sans+3&family=Space+Grotesk:wght@700&family=Inter&display=swap";
const idOf = (name: string) => `q-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export default function WebsiteForm({ linkRef }: { linkRef: string }) {
  const draftKey = `trustnova-website-form-${linkRef}`;
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [problems, setProblems] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);
  const [state, setState] = useState<"filling" | "sending" | "sent">("filling");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Answers are kept on this device until they are sent, so closing the page doesn't lose them.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey) || "null");
      if (saved?.answers && typeof saved.answers === "object") {
        setAnswers(saved.answers);
        setStep(Math.min(Math.max(Number(saved.step) || 0, 0), STEPS.length - 1));
      }
    } catch {
      /* storage is blocked or damaged: the form still works, it just can't remember */
    }
    setLoaded(true);
  }, [draftKey]);

  useEffect(() => {
    if (!loaded || state === "sent") return;
    try {
      localStorage.setItem(draftKey, JSON.stringify({ answers, step }));
    } catch {
      /* same as above */
    }
  }, [answers, step, loaded, state, draftKey]);

  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [step, state]);

  const set = (field: Field, value: string | string[]) => {
    setAnswers((old) => ({ ...old, [field.name]: value }));
    setProblems(({ [field.name]: _fixed, ...rest }) => rest);
    setError("");
  };

  /** A new country clears the old state. It also sets the phone code, unless a number has already been typed. */
  const setCountry = (field: Field, id: string) => {
    set(field, id);
    setAnswers((old) => ({ ...old, State: "", ...(old["Phone or WhatsApp"] ? {} : { [PHONE_COUNTRY]: id || DEFAULT_PHONE_COUNTRY }) }));
    setProblems(({ State: _fixed, ...rest }) => rest);
  };

  const goTo = (next: number) => {
    moved.current = true;
    setError("");
    setStep(next);
  };

  const focusOn = (name: string) =>
    setTimeout(() => {
      const target = document.getElementById(idOf(name));
      (target?.matches("input,textarea,select") ? target : target?.querySelector<HTMLElement>("input"))?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "center" });
    }, 60);

  /** Checks one step. Shows the problems and moves to the first one; returns true when all is well. */
  const check = (index: number) => {
    const found: Record<string, string> = {};
    for (const item of STEPS[index].items) {
      if (!isField(item) || !visible(item, answers)) continue;
      const wrong = problem(item, answers[item.name], answers);
      if (wrong) found[item.name] = wrong;
    }
    const names = Object.keys(found);
    if (!names.length) return true;
    setProblems(found);
    setStep(index);
    setError(names.length === 1 ? "Please check 1 answer." : `Please check ${names.length} answers.`);
    focusOn(names[0]);
    return false;
  };

  async function send() {
    if (state === "sending") return;
    for (let index = 0; index < STEPS.length; index += 1) if (!check(index)) return;
    setState("sending");
    setError("");
    try {
      const response = await fetch("/website-form/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers }) });
      const result = (await response.json().catch(() => null)) as { success?: boolean; error?: string; problems?: Record<string, string> } | null;
      if (!response.ok || result?.success !== true) {
        const first = Object.keys(result?.problems ?? {})[0];
        if (first && result?.problems) {
          setProblems(result.problems);
          setStep(Math.max(0, STEPS.findIndex((s) => s.items.some((item) => isField(item) && item.name === first))));
          focusOn(first);
        }
        setError(result?.error || "We couldn't send your answers. They're still saved on this device, so please try again.");
        setState("filling");
        return;
      }
      moved.current = true;
      try {
        localStorage.removeItem(draftKey);
      } catch {
        /* nothing was stored */
      }
      setState("sent");
    } catch {
      setError("We couldn't send your answers. Check your internet and try again. Your answers are still saved on this device.");
      setState("filling");
    }
  }

  if (state === "sent") {
    return (
      <main className={styles.page}>
        <section className={styles.notice}>
          <CheckCircle2 size={56} className={styles.tick} aria-hidden />
          <h1 ref={heading} tabIndex={-1}>Thank you! We have your answers.</h1>
          <p>We&apos;ll go through your choices with you, then confirm what&apos;s included, the price and the dates in writing. Once you approve them, we start work.</p>
          <div className={styles.contact}>
            <a className={styles.primary} href={WHATSAPP_URL} rel="noopener noreferrer">WhatsApp {PHONE}</a>
            <a className={styles.secondary} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </section>
      </main>
    );
  }

  const current = STEPS[step];
  const last = step === STEPS.length - 1;

  const renderField = (field: Field) => {
    const id = idOf(field.name);
    const value = answers[field.name];
    const wrong = problems[field.name];
    const about = [field.hint && `${id}-hint`, wrong && `${id}-problem`].filter(Boolean).join(" ") || undefined;
    const required = isRequired(field, answers);
    const label = <>{field.label}{required && field.name !== "Confirmed" && <span className={styles.required}> (required)</span>}</>;
    const hint = field.hint && <span id={`${id}-hint`} className={styles.hint}>{field.hint}</span>;
    const warning = wrong && <span id={`${id}-problem`} className={styles.problem}>{wrong}</span>;
    const size = field.half ? styles.half : styles.full;

    if (field.kind === "phone" || field.kind === "country" || field.kind === "state") {
      const text = typeof value === "string" ? value : "";
      const here = typeof answers.Country === "string" ? answers.Country : "";
      const states = field.kind === "state" ? STATES[here] : undefined;
      const shared = { id, name: id, value: text, required, autoComplete: field.autoComplete, "aria-invalid": Boolean(wrong), "aria-describedby": about, className: styles.input };
      let control;
      if (field.kind === "phone") {
        const code = country(answers[PHONE_COUNTRY]) ?? country(DEFAULT_PHONE_COUNTRY)!;
        control = (
          <div className={styles.phone}>
            <span className={styles.code}>
              {/* the box shows only the code; the list shows the country names, so typing "ind" finds India */}
              <span aria-hidden>+{code.dial}</span><ChevronDown size={18} aria-hidden />
              <select aria-label="Country code" value={code.id} onChange={(event) => setAnswers((old) => ({ ...old, [PHONE_COUNTRY]: event.target.value }))}>
                {COUNTRIES.map((item) => <option key={item.id} value={item.id}>{item.name} (+{item.dial})</option>)}
              </select>
            </span>
            <input {...shared} type="tel" inputMode="tel" maxLength={maxLength(field)} onChange={(event) => set(field, event.target.value)} />
          </div>
        );
      } else if (field.kind === "country" || states || !here) {
        control = (
          <span className={styles.selectBox}>
            <select {...shared} disabled={field.kind === "state" && !here} onChange={(event) => (field.kind === "country" ? setCountry(field, event.target.value) : set(field, event.target.value))}>
              <option value="">{field.kind === "country" ? "Choose your country or region" : states ? `Choose your ${states.label}` : "Choose your country first"}</option>
              {field.kind === "country"
                ? COUNTRIES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)
                : states?.list.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
            <ChevronDown size={20} aria-hidden />
          </span>
        );
      } else {
        control = <input {...shared} type="text" maxLength={maxLength(field)} placeholder="Type your state or region" onChange={(event) => set(field, event.target.value)} />;
      }
      return (
        <div key={field.name} className={size}>
          <label htmlFor={id} className={styles.label}>{label}</label>
          {control}
          {warning}
        </div>
      );
    }

    if (field.kind === "text" || field.kind === "long") {
      const shared = {
        id, name: id, value: typeof value === "string" ? value : "", maxLength: maxLength(field), required,
        "aria-invalid": Boolean(wrong), "aria-describedby": about, className: styles.input,
        onChange: (event: { target: { value: string } }) => set(field, event.target.value),
      };
      return (
        <div key={field.name} className={size}>
          <label htmlFor={id} className={styles.label}>{label}</label>
          {field.kind === "long" ? <textarea {...shared} rows={4} /> : <input {...shared} type={field.input ?? "text"} autoComplete={field.autoComplete ?? "off"} />}
          {/* hints and errors go under the box, so boxes side by side always line up */}
          {hint}
          {warning}
        </div>
      );
    }

    const many = field.kind === "many";
    const chosen = asList(value);
    const full = many && field.max !== undefined && chosen.length >= field.max;
    const all = field.choices ?? [];
    const look = field.look;
    // Choices without a picture share a full row below the pictures, so nothing is left on an uneven row.
    const groups = look
      ? [
          { grid: styles[`${look}Grid`], items: all.filter((choice) => hasPreview(look, choice.value)) },
          { grid: all.filter((choice) => !hasPreview(look, choice.value)).length > 1 ? styles.pair : styles.stack, items: all.filter((choice) => !hasPreview(look, choice.value)) },
        ]
      : [{ grid: field.half || all.length < 2 ? styles.stack : all.length === 4 ? styles.four : "", items: all }];
    return (
      <fieldset key={field.name} id={id} className={`${size} ${styles.group}`} aria-describedby={about}>
        <legend className={styles.label}>{label}</legend>
        {hint}
        {groups.filter((group) => group.items.length > 0).map((group) => (
        <div key={group.grid || "rows"} className={`${styles.choices} ${group.grid}`}>
          {group.items.map((choice) => {
            const on = chosen.includes(choice.value);
            const code = field.look === "colour" ? colourCode(choice.value) : "";
            return (
              <label key={choice.value} className={`${styles.choice} ${on ? styles.on : ""} ${full && !on ? styles.off : ""}`}>
                <input
                  className={styles.native}
                  type={many ? "checkbox" : "radio"}
                  name={id}
                  checked={on}
                  disabled={full && !on}
                  aria-invalid={Boolean(wrong)}
                  onChange={() => set(field, many ? toggle(field, chosen, choice.value) : choice.value)}
                />
                {field.look && <Preview look={field.look} value={choice.value} />}
                <span className={styles.choiceRow}>
                  <span className={`${styles.mark} ${many ? styles.square : ""}`} aria-hidden>{on && <Check size={15} strokeWidth={3.5} />}</span>
                  <span>
                    <b>{choice.value}</b>
                    {(choice.note || code) && <small>{choice.note || code}</small>}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
        ))}
        {warning}
      </fieldset>
    );
  };

  return (
    <main className={styles.page}>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href={FONTS} />
      <header className={styles.top}>
        <Logo tight linked={false} imageClassName="h-11 w-auto" />
        <div className={styles.progress} role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of ${STEPS.length}`}>
          {STEPS.map((s, index) => <i key={s.title} className={index <= step ? styles.done : ""} />)}
        </div>
        <span className={styles.count}>{step + 1} of {STEPS.length}</span>
      </header>

      <form noValidate onSubmit={(event) => { event.preventDefault(); if (last) void send(); else if (check(step)) goTo(step + 1); }}>
        {step === 0 && (
          <div className={styles.welcome}>
            <p className={styles.kicker}>Website design form</p>
            <p className={styles.big}>Let&apos;s design your website.</p>
            <p>Pick the colours, style and features you like. It takes about 10 to 15 minutes. Not sure about a design choice? Choose <b>You decide</b>.</p>
          </div>
        )}
        <h1 ref={heading} tabIndex={-1} className={styles.title}>{current.title}</h1>
        <p className={styles.intro}>{current.intro}</p>

        <div className={styles.fields} aria-busy={!loaded}>
          {current.items.map((item, index) => {
            if (!visible(item, answers)) return null;
            if (item.kind === "note") return <p key={index} className={`${styles.full} ${styles.note} ${item.tone === "warn" ? styles.warn : ""}`}>{item.text}</p>;
            if (item.kind === "included") {
              return (
                <section key={index} className={`${styles.full} ${styles.included}`}>
                  <h2>{item.title}</h2>
                  <ul>{item.items.map((text) => <li key={text}><Check size={18} aria-hidden />{text}</li>)}</ul>
                </section>
              );
            }
            return renderField(item);
          })}
        </div>

        {last && <p className={styles.legal}>We use your answers to plan your website and prepare your quote. <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy policy</a></p>}
        <p className={styles.error} role="alert">{error}</p>
        <div className={styles.actions}>
          {step > 0 && <button type="button" className={styles.secondary} disabled={state === "sending"} onClick={() => goTo(step - 1)}><ArrowLeft size={18} aria-hidden />Back</button>}
          <button type="submit" className={styles.primary} disabled={!loaded || state === "sending"}>
            {last ? <>{state === "sending" ? "Sending..." : "Send my answers"}<Send size={18} aria-hidden /></> : <>Next<ArrowRight size={18} aria-hidden /></>}
          </button>
        </div>
        <p className={styles.saved}>Your answers are saved on this device until you send them.</p>
      </form>
    </main>
  );
}
