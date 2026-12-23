import { PROJECT_ROWS } from "@/lib/data";
import QuoteButtons from "./QuoteButtons";
import styles from "./pricing.module.css";

export default function ProjectCards() {
  return (
    <div className={styles.projects}>
      {PROJECT_ROWS.map(([title, sub, desc]) => (
        <article key={title}>
          <h3>{title}</h3>
          <strong>{sub}</strong>
          <p>{desc}</p>
          <QuoteButtons subject={title} start />
        </article>
      ))}
    </div>
  );
}
