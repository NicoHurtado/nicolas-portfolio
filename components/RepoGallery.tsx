"use client";

import { useMemo, useState } from "react";
import type { GithubRepo } from "@/lib/github";
import { profile } from "@/data/profile";
import { repoDescription } from "@/data/projects";
import { ui } from "@/data/ui";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./motion";

const INITIAL = 9;

// "AI_text_generation" → "AI text generation"
function humanize(name: string) {
  return name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
}

export default function RepoGallery({ repos }: { repos: GithubRepo[] }) {
  const { lang: uiLang } = useLang();
  const t = ui[uiLang].repos;
  // "All" and "Other" are internal keys; their labels come from `t`.
  const [filter, setFilter] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      const lang = r.language ?? "Other";
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [repos]);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? repos
        : repos.filter((r) => (r.language ?? "Other") === filter),
    [repos, filter]
  );

  const visible = expanded ? filtered : filtered.slice(0, INITIAL);

  return (
    <div className="rounded-2xl border border-line bg-surface/70 p-5 sm:rounded-[28px] sm:p-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <span className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="kicker text-accent">{t.kicker}</span>
            </span>
            <h3 className="mt-3 font-display text-[clamp(1.6rem,6.5vw,2.6rem)] font-semibold tracking-tight text-ink">
              {t.title}
            </h3>
            {/* The number is the point of this block — a visitor skimming
                should register the volume of work without reading a word. */}
            <p className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-[clamp(2.6rem,11vw,4rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {repos.length}
              </span>
              <span className="max-w-[16rem] text-[15px] leading-snug text-body">
                {t.count}
              </span>
            </p>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group/gh meta inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5 text-ink transition-colors duration-300 hover:border-ink sm:px-5"
          >
            {t.viewProfile}
            <span className="transition-transform duration-300 ease-soft group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-7 sm:mt-8">
          <div className="scroll-row">
            {[["All", repos.length] as const, ...languages].map(([lang, count]) => (
              <button
                key={lang}
                onClick={() => {
                  setFilter(lang);
                  setExpanded(false);
                }}
                className={`shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 sm:text-[12px] ${
                  filter === lang
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-body hover:border-ink hover:text-ink"
                }`}
              >
                {lang === "All" ? t.all : lang === "Other" ? t.other : lang}{" "}
                <span
                  className={
                    filter === lang ? "text-paper/70" : "text-accent"
                  }
                >
                  {count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-7 grid gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {visible.map((repo, i) => (
          <Reveal key={repo.name} delay={(i % 3) * 0.06} y={20}>
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-paper p-5 sm:p-6 transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-faint hover:shadow-[0_18px_40px_-24px_rgba(16,16,16,0.18)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-display text-[18px] font-semibold capitalize tracking-tight text-ink sm:text-[19px]">
                    {humanize(repo.name)}
                  </h4>
                  <span className="text-faint transition-all duration-300 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                    ↗
                  </span>
                </div>
                {repoDescription(repo.name, repo.description, uiLang) ? (
                  <p className="mt-2.5 text-[15px] leading-relaxed text-body">
                    {repoDescription(repo.name, repo.description, uiLang)}
                  </p>
                ) : null}
              </div>
              <div className="mt-5 flex items-center gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                {repo.language ? (
                  <span className="rounded-full bg-surface px-2.5 py-1 text-body">{repo.language}</span>
                ) : null}
                {repo.stars > 0 ? <span>★ {repo.stars}</span> : null}
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {filtered.length > INITIAL ? (
        <div className="mt-8 flex justify-center sm:mt-10">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="meta rounded-full bg-ink px-6 py-3.5 text-paper shadow-[0_10px_30px_-14px_rgba(16,16,16,0.7)] transition-transform duration-300 ease-soft hover:scale-[1.04] sm:px-8"
          >
            {expanded ? t.showLess : t.showAll(filtered.length)}
          </button>
        </div>
      ) : null}
    </div>
  );
}
