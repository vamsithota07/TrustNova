import Logo from "@/components/Logo";
import { EMAIL, PHONE, WHATSAPP_URL } from "@/lib/constants";
import styles from "./website-form.module.css";

export default function PrivateNotice({ expired }: { expired: boolean }) {
  return (
    <main className={styles.page}>
      <section className={styles.notice}>
        <Logo tight linked={false} imageClassName="h-16 w-auto" />
        <h1>{expired ? "This link isn't working" : "This page is private"}</h1>
        <p>
          {expired
            ? "It may have expired, or part of it may be missing. Ask us for a new one and we'll send it to you."
            : "To open the form, use the link we sent you. If you've already opened it, open that link again in this browser."}
        </p>
        <div className={styles.contact}>
          <a className={styles.primary} href={WHATSAPP_URL} rel="noopener noreferrer">WhatsApp {PHONE}</a>
          <a className={styles.secondary} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </section>
    </main>
  );
}
