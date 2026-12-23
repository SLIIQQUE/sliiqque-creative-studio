"use client";

import { useState } from "react";
import styles from "./pricing.module.css";

const ITEMS = [
  { key: "videos", label: "Vertical videos", hint: "15 to 30 seconds each" },
  { key: "stills", label: "AI stills", hint: "Product or lifestyle" },
  { key: "commercials", label: "AI commercials", hint: "30 to 60 seconds, with cutdowns" },
  { key: "humans", label: "Digital humans", hint: "Identity-locked AI person" },
];

export default function CustomMix() {
  const [qty, setQty] = useState<Record<string, number>>({ videos: 0, stills: 0, commercials: 0, humans: 0 });
  const [often, setOften] = useState("Every month");
  const [note, setNote] = useState("");

  const step = (key: string, by: number) => setQty((q) => ({ ...q, [key]: Math.min(99, Math.max(0, q[key] + by)) }));

  const lines = ITEMS.filter((i) => qty[i.key] > 0).map((i) => `${qty[i.key]} x ${i.label}`);
  const message = ["Hello SLIIQQUE, I would like a quote for a custom mix.", ...lines, `How often: ${often}`, note.trim() && `More detail: ${note.trim()}`].filter(Boolean).join("\n");

  return (
    <div className={styles.mix}>
      <div>
        {ITEMS.map((i) => (
          <div key={i.key} className={styles.item}>
            <div>
              <strong>{i.label}</strong>
              <span>{i.hint}</span>
            </div>
            <div className={styles.stepper} role="group" aria-label={i.label}>
              <button type="button" aria-label={`Fewer: ${i.label}`} disabled={qty[i.key] === 0} onClick={() => step(i.key, -1)}>−</button>
              <output>{qty[i.key]}</output>
              <button type="button" aria-label={`More: ${i.label}`} onClick={() => step(i.key, 1)}>+</button>
            </div>
          </div>
        ))}
        <div className={styles.item}>
          <strong>How often?</strong>
          <div className={styles.choices}>
            {["Every month", "Just once"].map((o) => (
              <button key={o} type="button" aria-pressed={often === o} onClick={() => setOften(o)}>{o}</button>
            ))}
          </div>
        </div>
        <label className={styles.note}>
          <span>Something else in mind? (optional)</span>
          <textarea rows={3} maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Tell us what you need that is not listed" />
        </label>
      </div>

      <aside className={styles.summary}>
        <h3>your mix</h3>
        <ul aria-live="polite">
          {lines.map((l) => <li key={l}>{l}</li>)}
          {lines.length > 0 && <li>{often}</li>}
        </ul>
        {lines.length > 0 || note.trim() ? (
          <>
            <a className={styles.accent} href={`https://wa.me/2347041000085?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>
            <a className={styles.outline} href={`mailto:hello@sliiqque.space?subject=${encodeURIComponent("Custom mix quote")}&body=${encodeURIComponent(message)}`}>Send by email</a>
          </>
        ) : (
          <p>Add only what you want. Leave the rest at zero.</p>
        )}
      </aside>
    </div>
  );
}
