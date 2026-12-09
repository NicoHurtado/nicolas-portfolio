"use client";

import { highlightedProjects } from "@/data/projects";
import type { GithubRepo } from "@/lib/github";
import { ui } from "@/data/ui";
import { useLang } from "@/lib/i18n";
import RepoGallery from "./RepoGallery";
import { Kicker, Reveal, WordsIn } from "./motion";

export default function Projects({ repos }: { repos: GithubRepo[] }) {
  const { lang } = useLang();
  const t = ui[lang].projects;
  return (
    <section id="projects" className="section-y shell scroll-mt-20 sm:scroll-mt-24">
      <Kicker index="03" label={t.kicker} />
      <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,9vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:mt-6">
        <WordsIn text={t.titleA} />{" "}
        <WordsIn
          text={t.titleB}
          delay={0.15}
          className="font-serif font-normal italic tracking-normal"
        />
      </h2>

      {/* featured projects — quiet editorial rows */}
      <div className="mt-10 sm:mt-16">
        {highlightedProjects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.04}>
            <article className="group grid gap-4 border-t border-line py-8 transition-colors duration-500 sm:gap-5 sm:py-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
              <div>
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="font-mono text-[13px] font-medium text-accent sm:text-[15px]">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-[clamp(1.45rem,6vw,2.4rem)] font-semibold tracking-tight text-ink transition-transform duration-500 ease-soft group-hover:translate-x-1.5">
                    {p.name}
                  </h3>
                </div>
                <p className="mt-1.5 font-serif text-[17px] italic text-body sm:text-lg md:pl-10">
                  {p.kind[lang]}
                </p>
                {p.stats ? (
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-2.5 md:pl-10 xl:grid-cols-4">
                    {p.stats.map((stat) => (
                      <div
                        key={stat.label.en}
                        className="rounded-2xl border border-line bg-paper px-3.5 py-3"
                      >
                        <span className="block font-display text-[19px] font-semibold leading-tight tracking-tight text-ink sm:text-xl">
                          {stat.value[lang]}
                        </span>
                        <span className="mt-1 block font-mono text-[10.5px] uppercase leading-snug tracking-[0.1em] text-muted">
                          {stat.label[lang]}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2 md:pl-10">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-body"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 sm:gap-5 md:pt-1.5">
                <p className="text-[17px] leading-relaxed text-body">{p.description[lang]}</p>
                <div className="meta flex items-center gap-6">
                  {p.live ? (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
                    >
                      {t.live}
                      <span className="transition-transform duration-300 ease-soft group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  ) : null}
                  {p.code ? (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
                    >
                      {t.code}
                      <span className="transition-transform duration-300 ease-soft group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* live GitHub feed */}
      {repos.length > 0 ? (
        <div className="mt-14 sm:mt-20">
          <RepoGallery repos={repos} />
        </div>
      ) : null}
    </section>
  );
}
