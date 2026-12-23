import Link from "next/link";
import Reveal from "./Reveal";
import { SecHead } from "./ui";
import CompareTable from "./pricing/CompareTable";
import styles from "./pricing/pricing.module.css";

/** The home page version of the comparison: retainers only, with links to projects and the custom mix. */
export default function Pricing({ index }: { index?: string }) {
  return (
    <section className="sec" id="pricing">
      <Reveal className="container">
        <SecHead index={index} title="investment" aside={<p>Compare the monthly retainers, then ask for a quote written to your brief.</p>} />
        <CompareTable />
        <p className={styles.nudge}>Need something else? <Link href="/pricing#projects">See one-off projects</Link> or <Link href="/pricing#custom">build your own mix</Link>.</p>
      </Reveal>
    </section>
  );
}
