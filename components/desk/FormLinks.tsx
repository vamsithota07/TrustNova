"use client";

import { Check, Copy, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

type Made = { client: string; ref: string; link: string; expiresAt: number };
const STORE = "trustnova-form-links";

/** Makes a private website form link for one client. The client's name stays in this browser: it is never sent or put in the link. */
export default function FormLinks({ ready }: { ready: boolean }) {
  const [client, setClient] = useState("");
  const [days, setDays] = useState("30");
  const [made, setMade] = useState<Made[]>([]);
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "[]");
      if (Array.isArray(saved)) setMade(saved.filter((item: Made) => item?.expiresAt * 1000 > Date.now()));
    } catch {
      /* nothing saved yet */
    }
  }, []);

  async function copy(item: Made) {
    try {
      await navigator.clipboard.writeText(item.link);
      setCopied(item.ref);
    } catch {
      setError("The link couldn't be copied. Select it below and copy it yourself.");
    }
  }

  async function make(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/desk/website-form/link", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ days: Number(days) }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      const item: Made = { client: client.trim(), ref: result.ref, link: result.link, expiresAt: result.expiresAt };
      const next = [item, ...made].slice(0, 100);
      setMade(next);
      setClient("");
      try {
        localStorage.setItem(STORE, JSON.stringify(next));
      } catch {
        /* the link still shows on this page */
      }
      await copy(item);
    } catch (caught) {
      setError(caught instanceof Error && caught.message ? caught.message : "The link couldn't be made. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const input = "mt-2 w-full rounded-xl border border-brand-dim bg-white px-4 py-3 text-brand-white outline-none focus:border-accent-warm focus:ring-2 focus:ring-accent-warm/30";
  return (
    <main className="min-h-screen bg-brand-dark px-5 py-12 text-brand-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">Website form links</h1>
        <p className="mt-2 text-brand-silver">Make a separate private link for each client. When they send the form, their answers go to your Google Sheet.</p>

        {!ready && <p className="mt-6 rounded-xl bg-red-50 p-4 font-semibold text-red-800">Links can&apos;t be made yet: WEBSITE_FORM_SECRET needs to be set up first.</p>}

        <form onSubmit={make} className="mt-8 rounded-2xl border border-brand-rule bg-white p-6">
          <label htmlFor="client" className="font-semibold">Client name</label>
          <p id="client-help" className="text-sm text-brand-silver">Only for your list in this browser. It isn&apos;t in the link.</p>
          <input id="client" aria-describedby="client-help" required maxLength={80} autoComplete="off" value={client} onChange={(event) => setClient(event.target.value)} className={input} />
          <label htmlFor="days" className="mt-5 block font-semibold">The link works for</label>
          <select id="days" value={days} onChange={(event) => setDays(event.target.value)} className={input}>
            {[7, 14, 30, 60].map((option) => <option key={option} value={option}>{option} days</option>)}
          </select>
          <button disabled={busy || !ready || !loaded} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-accent-warm px-4 py-4 font-semibold text-white disabled:opacity-60"><Link2 size={18} aria-hidden />{busy ? "Making the link..." : "Make and copy link"}</button>
          <p role="status" className="mt-3 min-h-6 text-sm font-semibold text-green-800">{copied && "Link copied. Paste it into WhatsApp or an email."}</p>
          {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
        </form>

        {made.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">Links made in this browser</h2>
            <ul className="mt-4 space-y-3">
              {made.map((item) => (
                <li key={item.ref} className="rounded-2xl border border-brand-rule bg-white p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <b className="block truncate">{item.client}</b>
                      <span className="text-sm text-brand-silver">Works until {new Date(item.expiresAt * 1000).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}. Reference {item.ref}</span>
                    </div>
                    <button type="button" onClick={() => copy(item)} aria-label={`Copy the link for ${item.client}`} className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-brand-dim px-4 font-semibold">
                      {copied === item.ref ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}{copied === item.ref ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <code className="mt-3 block select-all break-all rounded-lg bg-brand-dark p-3 text-xs">{item.link}</code>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
