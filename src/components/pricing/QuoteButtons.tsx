import { emailQuote, whatsappQuote } from "@/lib/enquire";
import styles from "./pricing.module.css";

export default function QuoteButtons({ subject, start = false }: { subject: string; start?: boolean }) {
  return (
    <div className={start ? `${styles.contact} ${styles.start}` : styles.contact}>
      <a className={styles.primary} href={whatsappQuote(subject)} target="_blank" rel="noreferrer" aria-label={`WhatsApp us about ${subject}`}>WhatsApp</a>
      <a className={styles.secondary} href={emailQuote(subject)} aria-label={`Email us about ${subject}`}>Email</a>
    </div>
  );
}
