"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/data/profile";
import { Reveal, WordsIn } from "./motion";

/** One paragraph word: fades from ghost-gray to ink as the section scrolls. */
function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: any;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.38, 1]);
  return (
    <motion.span style={{ opacity }} className="text-ink">
      {children}{" "}
    </motion.span>
  );
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });

  const words = profile.bio.split(" ");

  return (
    <section className="shell py-14 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:items-start lg:gap-16">
        <div>
          <Reveal y={12}>
            <div className="flex items-center gap-2.5">
              <span className="kicker-dot" />
              <span className="kicker">The approach</span>
            </div>
          </Reveal>

          <h2 className="mt-4 font-display text-[clamp(1.7rem,7vw,2.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
            <WordsIn text="Complexity in." />
            <br />
            <WordsIn
              text="Clarity out."
              delay={0.15}
              className="font-serif font-normal italic tracking-normal"
            />
          </h2>

          {/* Tech communication — the CV's other half. The audience number is
              the headline here: it is the one credential on this page that
              nothing else on a resume conveys. */}
          <Reveal delay={0.15}>
            <a
              href={profile.tiktok}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 block w-full max-w-sm rounded-3xl border border-line bg-paper p-6 transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-ink hover:shadow-[0_26px_60px_-30px_rgba(16,16,16,0.4)] sm:p-7"
            >
              <span className="flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper transition-colors duration-500 group-hover:bg-accent sm:h-14 sm:w-14">
                  {/* Official TikTok mark (Simple Icons, CC0) */}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    fill="currentColor"
                    role="img"
                    aria-label="TikTok"
                  >
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-ink sm:text-[12px]">
                  TikTok ↗
                </span>
              </span>

              <span className="mt-5 block font-display text-[clamp(2.4rem,10vw,3.4rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {profile.tiktokFollowers}
              </span>
              <span className="mt-2 block text-[15px] leading-snug text-body sm:text-base">
                followers who learn AI, data and software from me
              </span>
              <span className="mt-4 block border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:text-[11.5px]">
                {profile.tiktokHandle}
              </span>
            </a>
          </Reveal>
        </div>

        <div>
          <p
            ref={ref}
            className="max-w-2xl text-[19px] leading-relaxed sm:text-2xl sm:leading-[1.5]"
          >
            {words.map((word, i) => (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[i / words.length, Math.min(1, (i + 6) / words.length)]}
              >
                {word}
              </Word>
            ))}
          </p>

          <Reveal delay={0.08} className="mt-7">
            <p className="max-w-2xl text-[17px] leading-relaxed text-body">
              I&apos;m also a{" "}
              <span className="text-ink">technology communicator</span>:{" "}
              {profile.tiktokFollowers} people follow along on TikTok, where I
              make AI, data, and software engineering easy to understand for a
              general audience.
            </p>
          </Reveal>

          {/* Interests — a quiet coda, not a section of its own */}
          <Reveal delay={0.12} className="mt-8">
            <div className="max-w-2xl border-t border-line pt-6">
              <p className="kicker">What pulls me in</p>
              <p className="mt-3 leading-relaxed text-body">
                {profile.interests}
              </p>
              {/* The one that's personal, given room to read as such. */}
              <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-accent/25 bg-accent-soft p-4 sm:gap-4 sm:p-5">
                <span className="mt-0.5 text-accent" aria-hidden>
                  <svg
                    viewBox="0 0 16 16"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1.6 8.4h2.8l1.3-3.1 2.2 6 1.5-3.6 1 1.9h4" />
                  </svg>
                </span>
                <span>
                  <span className="block font-display text-[17px] font-semibold tracking-tight text-ink sm:text-lg">
                    Wellness &amp; health
                  </span>
                  <span className="mt-1 block leading-relaxed text-body">
                    The idea of contributing to people&apos;s health from
                    technology — prevention above all — genuinely excites me.
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
