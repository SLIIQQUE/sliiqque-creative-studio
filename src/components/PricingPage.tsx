import Link from "next/link";
import Reveal from "./Reveal";
import { PageHero, SecHead } from "./ui";
import CompareTable from "./pricing/CompareTable";
import CustomMix from "./pricing/CustomMix";
import ProjectCards from "./pricing/ProjectCards";
import styles from "./pricing/pricing.module.css";

const BREADCRUMB = [{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }];

export default function PricingPage() {
  return (
    <>
      <PageHero
        h1="pricing"
        className="page-hero--flush"
        breadcrumb={BREADCRUMB}
        sub="Three monthly retainers, fixed-scope projects, or a mix of your own. Every quote is written to your brief and sent within one working day."
      />

      <section className="sec" id="retainers">
        <div className="container">
          <Reveal>
            <SecHead index="01 / Retainers" title="monthly retainers" aside={<p>Compare what is included, then ask for a quote.</p>} />
          </Reveal>
          <CompareTable />
          <p className={styles.nudge}>None of these fit? <a href="#custom">Build your own mix</a> or <a href="#projects">order a single project</a>.</p>
        </div>
      </section>

      <section className="sec" id="projects">
        <div className="container">
          <Reveal>
            <SecHead index="02 / Projects" title="one-off projects" aside={<p>Fixed scope. Every project includes two revision rounds and full commercial usage rights.</p>} />
          </Reveal>
          <ProjectCards />
        </div>
      </section>

      <section className="sec" id="custom">
        <div className="container">
          <Reveal>
            <SecHead index="03 / Your own mix" title="build your own mix" aside={<p>Only want videos, or a different number? Choose exactly what you need and we quote that.</p>} />
          </Reveal>
          <CustomMix />
          <p className={styles.form}>Prefer a form? <Link href="/contact">Use our contact form</Link>.</p>
        </div>
      </section>

    </>
  );
}
