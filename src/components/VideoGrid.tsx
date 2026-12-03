"use client";

import { useEffect, useRef, useState } from "react";
import VideoEmbed from "./VideoEmbed";

type Item = { youtubeId: string; title: string; description: string; type: string; orientation: "landscape" | "portrait"; uploadDate?: string };

const nice = (d?: string) => {
  const t = d ? Date.parse(`${d}T00:00:00Z`) : NaN;
  return Number.isNaN(t) ? "" : new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

/** Films by upload date, newest first. A stable sort, so films with the same date keep the order set in the admin. */
const newestFirst = (items: Item[]) => items.map((v, i) => ({ v, i })).sort((a, b) => (b.v.uploadDate ?? "").localeCompare(a.v.uploadDate ?? "") || a.i - b.i).map((x) => x.v);

function Latest({ v }: { v: Item }) {
  const portrait = v.orientation === "portrait";
  return (
    <article className={`vlatest${portrait ? " vlatest--tall" : ""}`}>
      <div className="vlatest__media"><VideoEmbed youtubeId={v.youtubeId} title={v.title} portrait={portrait} /></div>
      <div className="vlatest__text">
        <p className="vlatest__kicker"><span>Latest film</span>{nice(v.uploadDate) ? <time dateTime={v.uploadDate}>{nice(v.uploadDate)}</time> : null}</p>
        <h2 className="vlatest__title">{v.title}</h2>
        {v.description ? <p className="vlatest__desc">{v.description}</p> : null}
        <p className="vlatest__type">{v.type}</p>
      </div>
    </article>
  );
}

const GAP = 12;
const ratio = (v: Item) => (v.orientation === "portrait" ? 9 / 16 : 16 / 9);

/**
 * Splits films (in date order) into rows that each fill the full width at one shared height, so the layout has no blank space.
 * Dynamic programming picks the breaks that keep every row, the last included, closest to the target height.
 */
function rowsFor(items: Item[], width: number): Item[][] {
  const n = items.length;
  if (!n) return [];
  const target = Math.min(500, Math.max(250, width * 0.37));
  const ars = items.map(ratio);
  const best = new Array<number>(n + 1).fill(Infinity);
  const from = new Array<number>(n + 1).fill(0);
  best[0] = 0;
  for (let j = 1; j <= n; j++) {
    let sum = 0;
    for (let i = j - 1; i >= 0 && j - i <= 6; i--) {
      sum += ars[i];
      const h = (width - GAP * (j - i - 1)) / sum;
      const cost = best[i] + Math.log(h / target) ** 2;
      if (cost < best[j]) { best[j] = cost; from[j] = i; }
    }
  }
  const rows: Item[][] = [];
  for (let j = n; j > 0; j = from[j]) rows.unshift(items.slice(from[j], j));
  return rows;
}

function Tile({ v }: { v: Item }) {
  const portrait = v.orientation === "portrait";
  const when = nice(v.uploadDate);
  return (
    <article className="vflow__item" style={{ flex: `${ratio(v)} 1 0` }}>
      <VideoEmbed
        youtubeId={v.youtubeId}
        title={v.title}
        portrait={portrait}
        overlay={<span className="vflow__cap"><span className="vflow__chip">{v.type}{when ? ` · ${when}` : ""}</span><span className="vflow__title">{v.title}</span></span>}
      />
    </article>
  );
}

/**
 * All films, newest first, with a filter by type. The newest is shown large as "Latest film".
 * The rest follow in date order as a gapless mosaic: rows that fill the full width, each film at its own shape.
 */
export default function VideoGrid({ items, types }: { items: Item[]; types: string[] }) {
  const [type, setType] = useState("All");
  const shown = newestFirst(items.filter((v) => type === "All" || v.type === type));
  const [latest, ...rest] = shown;
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1380);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = () => setWidth(Math.round(el.getBoundingClientRect().width) || 1380);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [rest.length > 0]);
  const rows = rowsFor(rest, width);
  return (
    <>
      {types.length > 1 ? (
        <div className="vgrid__filters" role="group" aria-label="Filter films by type">
          {["All", ...types].map((t) => (
            <button key={t} type="button" className="vgrid__chip" aria-pressed={type === t} onClick={() => setType(t)}>{t}</button>
          ))}
        </div>
      ) : null}
      {latest ? <Latest key={latest.youtubeId} v={latest} /> : null}
      {rest.length ? <div className="vflow" ref={box}>{rows.map((r) => <div className="vflow__row" key={r[0].youtubeId}>{r.map((v) => <Tile key={v.youtubeId} v={v} />)}</div>)}</div> : null}
    </>
  );
}
