import type { CSSProperties, ReactNode } from "react";
import { colourCode } from "@/lib/website-form";
import styles from "./website-form.module.css";

/** The pictures on the choices. They are decoration only: every choice also has its name as text. */

const SITE: Record<string, { bg: string; ink: string; button: string; round: number; font: string; words: string; art: CSSProperties }> = {
  "Clean and simple": { bg: "#fff", ink: "#1d1d1f", button: "#1d1d1f", round: 20, font: "700 20px/1.2 Poppins", words: "Simple.\nClear.", art: { background: "#e9edf2", borderRadius: 12 } },
  "Bold and modern": { bg: "#2b3cf0", ink: "#fff", button: "#d7ff3e", round: 3, font: "800 28px/0.95 Montserrat", words: "BE\nBOLD", art: { background: "#ff5a3c", borderRadius: "50%", width: 116, height: 116, right: -20, bottom: -26 } },
  "Elegant and premium": { bg: "#f6f1e8", ink: "#2a241d", button: "#b08d4a", round: 0, font: "500 24px/1.05 'Playfair Display'", words: "Timeless\nbeauty", art: { background: "linear-gradient(160deg,#d8c7a3,#8d7446)", borderRadius: "60px 60px 0 0", width: 74, height: 106, bottom: 0 } },
  "Warm and friendly": { bg: "#fff3e6", ink: "#5a3422", button: "#e2763f", round: 20, font: "800 22px/1.05 Nunito", words: "Hello,\nneighbour!", art: { background: "#f8c27e", borderRadius: "46% 54% 60% 40%" } },
  "Fun and colourful": { bg: "#ffe14d", ink: "#3a1670", button: "#ff4f8b", round: 20, font: "900 25px/1 Nunito", words: "Let's\nplay!", art: { background: "#29c7c7", borderRadius: "50%", width: 78, height: 78, boxShadow: "-44px 30px 0 -14px #ff7a3c", bottom: 44 } },
  "Dark and dramatic": { bg: "#101014", ink: "#fff", button: "#ff6a3d", round: 6, font: "700 23px/1.02 'Space Grotesk'", words: "After\ndark", art: { background: "radial-gradient(circle at 35% 35%,#ff9a5a,#8a2be2 60%,#101014)", borderRadius: "50%" } },
};

const FONT: Record<string, [string, string]> = {
  Modern: ["600 26px/1.15 Poppins", "400 15px/1.4 Poppins"],
  Elegant: ["600 26px/1.15 'Playfair Display'", "400 15px/1.4 Lato"],
  Friendly: ["800 26px/1.15 Nunito", "400 15px/1.4 Nunito"],
  Strong: ["800 24px/1.15 Montserrat", "400 15px/1.4 'Open Sans'"],
  Classic: ["600 26px/1.15 Lora", "400 15px/1.4 'Source Sans 3'"],
  Tech: ["700 26px/1.15 'Space Grotesk'", "400 15px/1.4 Inter"],
};

const box = (key: string, className: string, style: CSSProperties) => <i key={key} className={className} style={style} />;
const photo = (key: string, style: CSSProperties) => box(key, styles.photo, style);
const line = (key: string, style: CSSProperties) => box(key, styles.line, style);
const button = (key: string, style: CSSProperties) => box(key, styles.miniButton, style);

const LAYOUT: Record<string, ReactNode> = {
  "Big photo": [photo("a", { inset: 0 }), line("b", { left: "26%", top: "36%", width: "48%", background: "#fff" }), button("c", { left: "40%", top: "60%" })],
  "Text and photo": [line("a", { left: "8%", top: "30%", width: "34%" }), line("b", { left: "8%", top: "46%", width: "27%", opacity: 0.4 }), button("c", { left: "8%", top: "66%" }), photo("d", { left: "52%", top: "16%", right: "7%", bottom: "14%" })],
  "Centred text": [line("a", { left: "20%", top: "26%", width: "60%" }), line("b", { left: "30%", top: "43%", width: "40%", opacity: 0.4 }), button("c", { left: "40%", top: "63%" })],
  "Video at the top": [photo("a", { inset: 0 }), <svg key="b" viewBox="0 0 40 40" className={styles.play}><circle cx="20" cy="20" r="19" fill="#fff" /><path d="M16 12l13 8-13 8z" fill="#B5482A" /></svg>],
  "Photo slider": [photo("a", { left: "14%", right: "14%", top: "14%", bottom: "28%" }), photo("b", { left: 0, width: "9%", top: "24%", bottom: "38%" }), photo("c", { right: 0, width: "9%", top: "24%", bottom: "38%" }), ...[44, 49, 54].map((left) => box(`d${left}`, styles.dot, { left: `${left}%`, background: left === 49 ? "#B5482A" : "#CFC5BA" }))],
  "Products first": [0, 1, 2, 3, 4, 5].map((k) => photo(`p${k}`, { left: `${8 + 29 * (k % 3)}%`, top: `${14 + 41 * Math.floor(k / 3)}%`, width: "26%", height: "34%" })),
};

/** Whether a choice has a picture. "You decide" and "Use my brand font" don't, so they get their own row. */
export const hasPreview = (look: string, value: string) =>
  look === "colour" || (look === "style" && value in SITE) || (look === "font" && value in FONT) || (look === "layout" && value in LAYOUT);

export default function Preview({ look, value }: { look: string; value: string }) {
  if (look === "colour") {
    const background = colourCode(value) || (value === "None" ? "linear-gradient(to top right,#fff 48%,#B5482A 49%,#B5482A 51%,#fff 52%)" : "linear-gradient(90deg,#D32F2F,#F2762E,#FBC531,#2E8B57,#2563EB,#6A3FB5)");
    return <span className={styles.colour} style={{ background }} aria-hidden />;
  }
  if (look === "style" && SITE[value]) {
    const s = SITE[value];
    return (
      <span className={styles.site} style={{ background: s.bg, color: s.ink }} aria-hidden>
        <i className={styles.siteLogo} style={{ background: s.ink }} />
        <span className={styles.siteWords} style={{ font: s.font }}>{s.words}</span>
        <i className={styles.siteButton} style={{ background: s.button, borderRadius: s.round }} />
        <i className={styles.siteArt} style={s.art} />
      </span>
    );
  }
  if (look === "font" && FONT[value]) {
    return (
      <span className={styles.fontSample} aria-hidden>
        <span style={{ font: FONT[value][0] }}>Your business</span>
        <span style={{ font: FONT[value][1] }}>This is how your text will look.</span>
      </span>
    );
  }
  if (look === "layout" && LAYOUT[value]) return <span className={styles.layout} aria-hidden><i className={styles.layoutBar} /><span>{LAYOUT[value]}</span></span>;
  return null;
}
