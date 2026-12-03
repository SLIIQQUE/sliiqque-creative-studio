"use client";

import { useState } from "react";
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

function Tile({ v }: { v: Item }) {
  const portrait = v.orientation === "portrait";
  return (
    <article className="vflow__item" style={{ "--ar": portrait ? 9 / 16 : 16 / 9 } as React.CSSProperties}>
      <VideoEmbed youtubeId={v.youtubeId} title={v.title} portrait={portrait} />
      <p className="vgrid__type">{v.type}{nice(v.uploadDate) ? <span> · {nice(v.uploadDate)}</span> : null}</p>
      <h3 className="vgrid__title">{v.title}</h3>
      {v.description ? <p className="vgrid__desc">{v.description}</p> : null}
    </article>
  );
}

/**
 * All films, newest first, with a filter by type. The newest is shown large as "Latest film".
 * The rest flow in date order in rows of equal height, horizontal and vertical films side by side, each at its own shape.
 */
export default function VideoGrid({ items, types }: { items: Item[]; types: string[] }) {
  const [type, setType] = useState("All");
  const shown = newestFirst(items.filter((v) => type === "All" || v.type === type));
  const [latest, ...rest] = shown;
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
      {rest.length ? <div className="vflow">{rest.map((v) => <Tile key={v.youtubeId} v={v} />)}</div> : null}
    </>
  );
}
