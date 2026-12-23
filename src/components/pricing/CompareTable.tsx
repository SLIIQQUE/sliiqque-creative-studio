import { PLANS } from "@/lib/data";
import QuoteButtons from "./QuoteButtons";
import styles from "./pricing.module.css";

// Mirrors the retainer feature lists in content.json.
const ROWS = [
  ["Vertical videos a month", "4", "8", "12"],
  ["AI stills a month", "8", "16", "24"],
  ["30s AI commercial", "No", "No", "Monthly"],
  ["Digital human", "Separate project", "Included", "Separate project"],
  ["Platforms", "1", "2", "3"],
  ["Paid-ad licence", "Add-on", "Add-on", "Included"],
  ["Revision rounds", "2", "2", "2"],
];

export default function CompareTable() {
  return (
    <>
    <div className={styles.stack}>
      {PLANS.map(([name, , , featured], i) => (
        <article key={name} className={featured ? `${styles.plan} ${styles.planDark}` : styles.plan}>
          <h3>{name}</h3>
          <dl>
            {ROWS.map(([label, ...cells]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{cells[i]}</dd>
              </div>
            ))}
          </dl>
          <QuoteButtons subject={name} />
        </article>
      ))}
    </div>
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <td />
            {PLANS.map(([name, , , featured]) => <th key={name} scope="col" className={featured ? styles.headDark : undefined}>{name}</th>)}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {cells.map((c, i) => <td key={i} className={PLANS[i][3] ? styles.hi : undefined}>{c}</td>)}
            </tr>
          ))}
          <tr>
            <td />
            {PLANS.map(([name, , , featured]) => (
              <td key={name} className={featured ? styles.hi : undefined}><QuoteButtons subject={name} /></td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
    </>
  );
}
