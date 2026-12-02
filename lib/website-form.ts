/**
 * The website design form: every question, in order. The page draws itself from this list and the server checks answers
 * against the same list, so a question only ever needs changing here. (Same questions as the PDF in client-kit.)
 */
import { STATES, country, fullPhone } from "./places";

export type Answers = Record<string, string | string[]>;
export type Choice = { value: string; note?: string };
/** "Not sure" and "You decide" can't be mixed with other answers. */
const ALONE = ["Not sure", "You decide"];
export type Field = {
  /** "phone" is a number box with a country code; "country" and "state" are dropdowns (state follows the country). */
  kind: "text" | "long" | "one" | "many" | "phone" | "country" | "state";
  name: string;
  label: string;
  hint?: string;
  required?: boolean | ((answers: Answers) => boolean);
  choices?: Choice[];
  /** How the choices are drawn: plain rows, or picture previews. */
  look?: "style" | "colour" | "font" | "layout";
  max?: number;
  /** In a "many" question, only one of these can be chosen. */
  oneOf?: string[];
  input?: "email" | "date";
  autoComplete?: string;
  half?: boolean;
  show?: (answers: Answers) => boolean;
};
export type Note = { kind: "note"; text: string; tone?: "warn" };
export type Included = { kind: "included"; title: string; items: string[] };
export type Step = { title: string; intro: string; items: (Field | Note | Included)[] };

export const COLOURS: Record<string, string> = {
  Red: "#D32F2F", Maroon: "#7B1E2B", Pink: "#E9679B", Orange: "#F2762E", Yellow: "#FBC531", Gold: "#C39A3B",
  Lime: "#9BCB3C", Green: "#2E8B57", Forest: "#1B4D3E", Teal: "#12868A", "Sky blue": "#56B4E9", Blue: "#2563EB",
  Navy: "#14305C", Purple: "#6A3FB5", Brown: "#7A5238", Grey: "#7D8590", Black: "#141414",
};
export const BACKGROUNDS: Record<string, string> = {
  White: "#FFFFFF", Cream: "#FBF4E6", "Light grey": "#EEF0F3", "Light blue": "#E6F1FB", Dark: "#17181D",
};
export const colourCode = (name: string) => COLOURS[name] || BACKGROUNDS[name] || "";

const YOU_DECIDE: Choice = { value: "You decide", note: "Choose what suits my business" };
const list = (...values: string[]): Choice[] => values.map((value) => ({ value }));
const usesOwnColours = (a: Answers) => Array.isArray(a["Brand colours"]) && a["Brand colours"].length > 0;
const picksColours = (a: Answers) => !usesOwnColours(a);

export const STEPS: Step[] = [
  {
    title: "Your business",
    intro: "Tell us who you are and what you do.",
    items: [
      { kind: "text", name: "Business name", label: "Business name", required: true, autoComplete: "organization", half: true },
      { kind: "text", name: "Your name", label: "Your name", required: true, autoComplete: "name", half: true },
      { kind: "phone", name: "Phone or WhatsApp", label: "Phone or WhatsApp number", required: true, autoComplete: "tel-national", half: true },
      { kind: "text", name: "Email", label: "Email", required: true, input: "email", autoComplete: "email", half: true },
      { kind: "country", name: "Country", label: "Country or region", required: true, autoComplete: "country", half: true },
      { kind: "state", name: "State", label: "State or region", required: (a) => Boolean(STATES[String(a.Country)]), autoComplete: "address-level1", half: true },
      { kind: "text", name: "Current website or social page", label: "Current website or Instagram page", hint: "If you have one" },
      { kind: "long", name: "What the business does", label: "What does your business do?", hint: "A few words about what you sell or offer", required: true },
    ],
  },
  {
    title: "Your goals",
    intro: "These answers shape everything we design.",
    items: [
      {
        kind: "many", name: "Main goal", label: "What should your website do?", hint: "Choose all that apply", required: true,
        choices: [
          { value: "Get calls and WhatsApp messages", note: "People contact you quickly" }, { value: "Get bookings", note: "Appointments, tables or visits" },
          { value: "Sell products online", note: "Customers order on the website" }, { value: "Show my work", note: "Photos, projects or a portfolio" },
          { value: "Build trust", note: "Explain who you are and what you do" }, { value: "Not sure", note: "Please advise me" },
        ],
      },
      {
        kind: "many", name: "Type of website", label: "What kind of website do you need?", required: true, oneOf: ["Standard website", "One-page website"],
        hint: "Choose all that apply, but only one of Standard or One-page. We check what you need for an online store or booking website, then give you a separate quote.",
        choices: [
          { value: "Standard website", note: "Up to 8 pages" }, { value: "One-page website", note: "Everything on one long page" },
          { value: "New look for my current website", note: "We redesign the one you have" }, { value: "Online store", note: "Products, cart and payments. Separate quote" },
          { value: "Booking website", note: "Customers choose a date and time. Separate quote" }, YOU_DECIDE,
        ],
      },
      { kind: "long", name: "Customers", label: "Who are your customers?", hint: "Age, location and what they need", half: true },
      { kind: "long", name: "Why customers choose you", label: "Why do customers choose you?", hint: "What makes you different", half: true },
      { kind: "text", name: "Website I like 1", label: "A website you like", hint: "Paste a link", half: true },
      { kind: "text", name: "Why I like 1", label: "What do you like about it?", half: true },
      { kind: "text", name: "Website I like 2", label: "Another website you like", half: true },
      { kind: "text", name: "Why I like 2", label: "What do you like about it?", half: true },
      { kind: "text", name: "Website I like 3", label: "One more website you like", half: true },
      { kind: "text", name: "Why I like 3", label: "What do you like about it?", half: true },
    ],
  },
  {
    title: "Choose your style",
    intro: "Which one feels most like your business? These are examples, and your design will be made just for you.",
    items: [
      {
        kind: "one", name: "Website style", label: "Website style", hint: "Choose one", look: "style", required: true,
        choices: [
          { value: "Clean and simple", note: "Lots of space, easy to read" }, { value: "Bold and modern", note: "Big text, strong shapes" },
          { value: "Elegant and premium", note: "Refined, quiet luxury" }, { value: "Warm and friendly", note: "Soft shapes, welcoming" },
          { value: "Fun and colourful", note: "Bright, playful, full of energy" }, { value: "Dark and dramatic", note: "Dark background, glowing accents" }, YOU_DECIDE,
        ],
      },
      { kind: "text", name: "Style notes", label: "Want to mix two styles?", hint: "Tell us which ones" },
      {
        kind: "many", name: "Feels", label: "How should your website feel?", hint: "Choose up to three", max: 3,
        choices: list("Trustworthy", "Professional", "Friendly", "Luxurious", "Creative", "Energetic", "Calm", "Traditional", "Modern"),
      },
    ],
  },
  {
    title: "Choose your colours",
    intro: "Choose one colour for each question. We can adjust the exact shades later.",
    items: [
      { kind: "many", name: "Brand colours", label: "Do you already have brand colours?", choices: [{ value: "Use my brand colours", note: "Then you can skip the colour choices" }] },
      { kind: "text", name: "My brand colours", label: "My brand colours", hint: "Names or colour codes", required: true, show: usesOwnColours },
      { kind: "one", name: "Main colour", label: "Main colour", hint: "Used most: for your header, headings and key areas", look: "colour", show: picksColours, choices: list(...Object.keys(COLOURS), "You decide") },
      {
        kind: "one", name: "Second colour", label: "Second colour", hint: "For buttons and highlights. It should stand out from your main colour.", look: "colour", show: picksColours,
        choices: list(...Object.keys(COLOURS).filter((name) => name !== "Grey"), "None", "You decide"),
      },
      { kind: "one", name: "Background colour", label: "Background colour", hint: "The colour behind your text and photos", look: "colour", show: picksColours, choices: list(...Object.keys(BACKGROUNDS), "You decide") },
      { kind: "text", name: "Colours to avoid", label: "Are there any colours you don't want?" },
    ],
  },
  {
    title: "Fonts and layout",
    intro: "Choose one option for each question.",
    items: [
      { kind: "one", name: "Font style", label: "Which lettering do you like?", look: "font", choices: [...list("Modern", "Elegant", "Friendly", "Strong", "Classic", "Tech", "Use my brand font"), YOU_DECIDE] },
      { kind: "text", name: "Brand font", label: "What is your brand font called?", required: true, show: (a) => a["Font style"] === "Use my brand font" },
      {
        kind: "one", name: "Homepage layout", label: "What should people see first?", hint: "This is the top of your homepage", look: "layout",
        choices: [...list("Big photo", "Text and photo", "Centred text", "Video at the top", "Photo slider", "Products first"), YOU_DECIDE],
      },
      { kind: "one", name: "Animation", label: "How much movement would you like?", choices: list("None", "A little", "Lots", "You decide") },
    ],
  },
  {
    title: "Pages and features",
    intro: "Choose everything you need. If you go beyond our standard website, we'll give you a quote before we start.",
    items: [
      {
        kind: "many", name: "Pages", label: "Which pages do you need?", hint: "Our standard website has up to 8 pages, including Home",
        choices: list("Home", "About us", "Services", "Products or menu", "Our work or gallery", "Prices", "Customer reviews", "Our team", "Blog", "Questions and answers", "Book now", "Contact"),
      },
      { kind: "text", name: "Other pages", label: "Any other pages?" },
      {
        kind: "included", title: "Included with our standard website",
        items: ["Works well on phones, tablets and computers", "Contact form", "WhatsApp chat button", "Basic Google search setup (SEO)", "Google Analytics 4 visitor reports", "30 days of support after launch, for bugs and small edits"],
      },
      {
        kind: "many", name: "Extras", label: "Would you like any extras?", hint: "Some extras may need a separate quote",
        choices: list("Online store", "Online payments", "Online booking", "Google map", "Instagram feed", "More than one language", "Newsletter sign-up", "Customer login", "File downloads", "Pop-up for offers", "Live chat", "Monthly website care"),
      },
      { kind: "long", name: "Other features", label: "Anything else it should do?" },
    ],
  },
  {
    title: "Your content",
    intro: "Don't worry if you don't have everything yet. Tell us what you have and where you need help.",
    items: [
      { kind: "note", tone: "warn", text: "Keep your details safe: please don't write passwords, OTPs, or card or bank details in this form." },
      { kind: "one", name: "Logo", label: "Logo", half: true, choices: list("I have a logo", "My logo needs a new look", "I need a new logo") },
      { kind: "one", name: "Website text", label: "Text for the website", half: true, choices: list("I will send it", "I have some, please improve it", "I need help writing it") },
      { kind: "one", name: "Photos", label: "Photos", half: true, choices: list("I have good photos", "I have some photos", "I need help with photos") },
      { kind: "one", name: "Domain", label: "Website name (domain)", half: true, choices: list("I already have one", "I need help choosing one", "Not sure") },
      { kind: "one", name: "Hosting", label: "Hosting (where the website is kept)", half: true, choices: list("I already have hosting", "I need advice", "Not sure") },
      { kind: "one", name: "After launch", label: "After launch", half: true, choices: list("I will update it myself", "I want monthly care", "Not sure yet") },
      { kind: "note", text: "You buy the website name and hosting, and they stay in your name. We advise you on what to buy and set everything up." },
      { kind: "text", name: "Website name", label: "Your website name", hint: "For example, yourshop.com", show: (a) => a.Domain === "I already have one" },
      { kind: "long", name: "Things to avoid", label: "Is there anything you don't like on websites?" },
    ],
  },
  {
    title: "Last step",
    intro: "A few final details, then send us your answers.",
    items: [
      { kind: "one", name: "Timing", label: "When would you like your website ready?", hint: "Most full websites take 2 to 4 weeks, depending on how quickly we get your content and feedback", choices: list("In 2 to 4 weeks", "In 1 to 2 months", "I'm flexible", "By a fixed date") },
      { kind: "text", name: "Fixed date", label: "What date do you need it by?", input: "date", required: true, show: (a) => a.Timing === "By a fixed date" },
      { kind: "text", name: "Budget", label: "Your budget", hint: "Optional. Please include the currency", half: true },
      { kind: "text", name: "Who approves the design", label: "Who will approve the design?", half: true },
      { kind: "one", name: "Contact by", label: "How should we contact you?", choices: list("WhatsApp", "Phone call", "Email", "Video call") },
      { kind: "text", name: "Best time to contact", label: "Best time to contact you" },
      { kind: "long", name: "Anything else", label: "Is there anything else we should know?", hint: "Languages, special requests" },
      { kind: "note", text: "What happens next: we'll go through your choices with you, then confirm what's included, the price and the dates in writing. Once you approve them, we start work. This form isn't a contract, and there's nothing to pay when you send it." },
      { kind: "many", name: "Confirmed", label: "Ready to send?", required: true, choices: [{ value: "These are my choices", note: "TrustNova can use them to plan my website and prepare my quote" }] },
    ],
  },
];

/** The country chosen for the phone code is kept beside the number, under this name. */
export const PHONE_COUNTRY = "Phone country";

export const isField = (item: Step["items"][number]): item is Field => item.kind !== "note" && item.kind !== "included";
export const visible = (item: Step["items"][number], answers: Answers) => !isField(item) || !item.show || item.show(answers);
export const maxLength = (field: Field) => (field.kind === "long" ? 1500 : field.kind === "phone" ? 25 : field.kind === "state" ? 80 : 300);

export const isRequired = (field: Field, answers: Answers) => (typeof field.required === "function" ? field.required(answers) : Boolean(field.required));

/** A "many" answer as a list. Drafts saved when a question took one answer hold plain text. */
export const asList = (value: unknown): string[] => (Array.isArray(value) ? value : typeof value === "string" && value ? [value] : []);

/** Whether two choices in a "many" question can't be chosen together. */
const clash = (field: Field, a: string, b: string) => ALONE.includes(a) || ALONE.includes(b) || Boolean(field.oneOf?.includes(a) && field.oneOf.includes(b));

/** Ticks or unticks a choice. Ticking one unticks any it can't be chosen with. */
export const toggle = (field: Field, chosen: string[], value: string) =>
  chosen.includes(value) ? chosen.filter((item) => item !== value) : [...chosen.filter((item) => !clash(field, item, value)), value];

/** What is wrong with one answer, in plain words, or "" when it's fine. */
export function problem(field: Field, value: string | string[] | undefined, answers: Answers): string {
  const empty = !value || value.length === 0 || (typeof value === "string" && !value.trim());
  if (empty) {
    if (!isRequired(field, answers)) return "";
    if (field.name === "Confirmed") return "Please tick this box before you send the form.";
    if (field.kind === "country") return "Please choose your country or region.";
    return field.kind === "one" || field.kind === "many" || field.kind === "state" ? "Please choose an option." : "Please fill this in.";
  }
  if (field.input === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())) return "Please check your email address.";
  if (field.kind === "phone" && (!/^\(?\+?[\d(][\d\s().-]*$/.test(String(value).trim()) || !/^\d{6,15}$/.test(String(value).replace(/\D/g, "")))) return "Please check your phone number.";
  return "";
}

/** Keeps only real questions, real choices and sensible lengths. Anything else a visitor sends is dropped. */
export function cleanAnswers(raw: unknown) {
  const given = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const has = (key: string) => Object.prototype.hasOwnProperty.call(given, key);
  const fields = STEPS.flatMap((step) => step.items).filter(isField);
  const all: Answers = {};
  for (const field of fields) {
    const value = has(field.name) ? given[field.name] : undefined;
    const allowed = field.choices?.map((choice) => choice.value) ?? [];
    if (field.kind === "many") {
      // the page never sends choices that clash; if they arrive anyway, the first one listed is kept
      const picked = allowed.filter((choice) => asList(value).includes(choice));
      const kept = picked.reduce<string[]>((list, choice) => (list.some((item) => clash(field, item, choice)) ? list : [...list, choice]), []);
      if (kept.length) all[field.name] = kept.slice(0, field.max ?? allowed.length);
    } else if (typeof value === "string") {
      if (field.kind === "country") {
        if (country(value)) all[field.name] = value;
      } else if (field.kind === "one") {
        if (allowed.includes(value)) all[field.name] = value;
      } else {
        // eslint-disable-next-line no-control-regex
        const text = value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ").trim().slice(0, maxLength(field));
        all[field.name] = field.kind === "long" ? text : text.replace(/\n+/g, " ");
      }
    }
  }
  const states = STATES[String(all.Country)];
  if (states && !states.list.includes(String(all.State))) delete all.State;          // the state must belong to the country
  const answers: Answers = {};
  const problems: Record<string, string> = {};
  const phoneCountry = has(PHONE_COUNTRY) ? country(given[PHONE_COUNTRY]) : undefined;
  if (phoneCountry) answers[PHONE_COUNTRY] = phoneCountry.id;
  for (const field of fields) {
    if (!visible(field, all)) continue;          // answers to questions that no longer apply are left out
    if (all[field.name]?.length) answers[field.name] = all[field.name];
    const wrong = problem(field, all[field.name], all);
    if (wrong) problems[field.name] = wrong;
  }
  return { answers, problems };
}

/** All the answers as readable text, grouped by step. */
export function summary(answers: Answers, ref: string) {
  const blocks = STEPS.map((step) => {
    const lines = step.items.filter(isField).filter((field) => answers[field.name]?.length).map((field) => {
      const value = answers[field.name];
      const shown = Array.isArray(value) ? value.join(", ") : field.kind === "phone" ? fullPhone(answers[PHONE_COUNTRY], value) : field.kind === "country" ? country(value)?.name ?? value : value;
      const code = field.look === "colour" ? colourCode(shown) : "";
      return `${field.name}: ${shown}${code ? ` ${code}` : ""}`;
    });
    return lines.length ? `${step.title.toUpperCase()}\n${lines.join("\n")}` : "";
  });
  return [`WEBSITE DESIGN FORM (link ${ref})`, ...blocks.filter(Boolean)].join("\n\n");
}
