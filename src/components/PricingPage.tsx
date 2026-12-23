import Link from "next/link";
import Reveal from "./Reveal";
import { PageHero, SecHead } from "./ui";
import CompareTable from "./pricing/CompareTable";
import CustomMix from "./pricing/CustomMix";
import ProjectCards from "./pricing/ProjectCards";
import styles from "./pricing/pricing.module.css";

const BREADCRUMB = [{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }];

const PAYMENT_TERMS = [
  ["Projects", "50% deposit to start, 50% on delivery."],
  ["Retainers", "Billed monthly in advance."],
  ["Currency", "Naira for Nigerian clients, US dollars for international clients."],
  ["Taxes", "Quotes exclude taxes, duties and withholding."],
  ["Notice", "Retainers end with 30 days' written notice."],
];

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

      <section className="sec rate-sec" id="extras">
        <div className="container">
          <Reveal>
            <SecHead index="04 / Terms" title="payment & terms" aside={<p>The terms that apply to every plan. Revision and add-on fees are set out in the <Link href="/policies">Studio Policies</Link>.</p>} />
          </Reveal>
          <Reveal className="rate-terms">
            <div className="rate-terms__col">
              <dl className="rate-terms__list">
                {PAYMENT_TERMS.map(([dt, dd]) => (
                  <div className="rate-terms__row" key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal className="rate-footnote">
            <p><strong>No logo design.</strong> SLIIQQUE works from the brand assets you supply.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
