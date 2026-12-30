"use client";
import { useState } from "react";
import { projects } from "../data";
const filters = [["all", "All"], ["full", "Full stack"], ["front", "Frontend"]] as const;
export default function Projects() {
  const [f, setF] = useState<string>("all");
  const list = projects.filter((p) => f === "all" || p.type === f);
  return (<>
    <div className="flex gap-2 mb-8" role="group" aria-label="Filter projects">
      {filters.map(([k, l]) => (
        <button key={k} aria-pressed={f === k} onClick={() => setF(k)}
          className={`rounded-full border px-4 py-1.5 text-sm transition ${f === k ? "bg-acc text-onacc border-acc" : "border-line hover:border-acc"}`}>{l}</button>))}
    </div>
    <div className="grid gap-6 md:grid-cols-2">
      {list.map((p) => (
        <article key={p.title} className="group rounded-3xl border border-line bg-surf p-7 transition hover:-translate-y-1 hover:border-acc hover:shadow-[8px_8px_0_var(--acc2)]">
          <h3 className="font-display text-2xl">{p.title}</h3>
          <p className="mt-3 text-mute">{p.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-md bg-bg px-2.5 py-1 text-xs border border-line">{t}</span>)}</div>
          <div className="mt-6 flex gap-5 font-semibold text-acc">
            <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live demo</a>}
          </div>
        </article>))}
    </div>
  </>);
}
