"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile, profileText, cv } from "@/data/profile";
import { ui } from "@/data/ui";
import { useLang } from "@/lib/i18n";
import { EASE } from "./motion";
import GridRise from "./GridRise";

export default function Hero() {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const t = ui[lang].hero;

  /* The tile field is framed differently on each layout — a right-hand panel
     beside the headline on desktop, a full-bleed backdrop behind it on phones —
     so the breakpoint is read in JS rather than with CSS classes. Mobile is the
     pre-hydration default: it is the framing that has to be right on the first
     paint, and the cheaper one to render. */
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setWide(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 34 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, ease: EASE, delay },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-24"
    >
      {/* The animation IS the background — white on white, no edges. */}
      {wide ? (
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-[48%] xl:w-[56%]"
          style={{
            // dissolve the canvas into the page instead of ending on a hard edge
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 34%), linear-gradient(to bottom, transparent 0%, #000 22%, #000 68%, transparent 96%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 34%), linear-gradient(to bottom, transparent 0%, #000 22%, #000 68%, transparent 96%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          <GridRise className="h-full w-full" />
        </div>
      ) : (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 14%, #000 60%, transparent 94%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 14%, #000 60%, transparent 94%)",
          }}
        >
          {/* A phone frames a tall, narrow slice of the grid, so the camera
              pulls back and sits higher and the cells grow. Nothing here waits
              for a cursor: the pointer is switched off (a touch-scroll would
              otherwise pin the swell wherever the finger landed and kill the
              idle motion for good), so the sweep is what carries the section:
              a diagonal from the upper left to the lower right, crossing the
              middle of the frame where it actually reads, at the full frame
              rate. The pixel ratio stays capped, which is what keeps the cost
              down on a phone. */}
          <GridRise
            className="h-full w-full"
            cellSize={0.034}
            gap={0.17}
            zoom={3.4}
            orbit={42}
            distance={2.3}
            altitude={1.35}
            lift={0.05}
            liftRadius={0.3}
            amplitude={0.028}
            haze={0.5}
            dpr={1.5}
            maxFps={60}
            speed={0.95}
            origin={[-0.086, -0.113]}
            driftAxis={[0.4, 0.062]}
            driftSpeed={1.6}
            ease={0.2}
            interactive={false}
          />
        </div>
      )}

      {/* soft veils so the name stays readable without hiding the motion.
          On phones the veil runs bottom-up (text sits at the bottom); from sm
          it also fades left-to-right, where the copy sits beside the motion. */}
      <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/70 to-transparent sm:bg-gradient-to-r sm:from-paper sm:via-paper/45" />
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-paper via-paper/75 to-transparent sm:h-64 sm:via-paper/55" />

      <div className="shell relative w-full pb-12 sm:pb-20">
        <motion.div {...enter(0.15)} className="flex items-center gap-2.5">
          <span className="kicker-dot" />
          <span className="kicker text-ink">
            {t.kicker}
          </span>
        </motion.div>

        <motion.h1
          {...enter(0.28)}
          className="mt-4 font-display text-[clamp(2.75rem,13vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:mt-5"
        >
          Nicolas
          <br />
          Hurtado A<span className="text-accent">.</span>
        </motion.h1>

        <motion.p
          {...enter(0.42)}
          className="mt-5 max-w-2xl text-[17px] leading-relaxed text-body sm:mt-7 sm:text-xl"
        >
          {profileText[lang].role} —{" "}
          <em className="font-serif text-[1.18em] italic text-ink">
            {t.tagline}
          </em>
        </motion.p>

        {/* Primary actions. The CV is the single thing a recruiter is most
            likely to want, so it leads — full-size, directly under the name,
            rather than tucked into a nav corner. */}
        <motion.div
          {...enter(0.56)}
          className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
        >
          <a
            href={cv[lang]}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-paper shadow-[0_14px_38px_-12px_rgba(16,16,16,0.75)] transition-transform duration-500 ease-soft hover:scale-[1.03] sm:px-9 sm:py-5 sm:text-[13px]"
          >
            {t.downloadCv}
            <span className="transition-transform duration-500 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
          <a
            href="#experience"
            className="group inline-flex items-center justify-center gap-3 rounded-full border border-ink/25 bg-paper/70 px-8 py-4 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-ink backdrop-blur-sm transition-colors duration-500 ease-soft hover:border-ink sm:px-9 sm:py-5 sm:text-[13px]"
          >
            {t.explore}
            <span className="transition-transform duration-500 ease-soft group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
        </motion.div>

        {/* The three facts a recruiter scans for. Each is a labelled card, so
            the value reads at a glance instead of hiding inside a sentence. */}
        <motion.div
          {...enter(0.7)}
          className="mt-6 grid max-w-2xl grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3"
        >
          <div className="rounded-2xl border border-line bg-paper/80 px-4 py-3 backdrop-blur-sm sm:px-5 sm:py-3.5">
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
              {t.basedIn}
            </span>
            <span className="mt-1 block font-display text-[17px] font-semibold tracking-tight text-ink sm:text-xl">
              {profile.location}
            </span>
            <span className="mt-0.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent sm:text-[11px]">
              {t.remote}
            </span>
          </div>

          <div className="rounded-2xl border border-accent/35 bg-accent-soft px-4 py-3 sm:px-5 sm:py-3.5">
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent sm:text-[11px]">
              {t.english}
            </span>
            <span className="mt-1 flex items-baseline gap-1.5">
              <span className="font-display text-[26px] font-semibold leading-none tracking-tight text-ink sm:text-3xl">
                {profile.english}
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted sm:text-[11px]">
                {t.advanced}
              </span>
            </span>
          </div>

          <div className="col-span-2 rounded-2xl border border-line bg-paper/80 px-4 py-3 backdrop-blur-sm sm:col-span-1 sm:px-5 sm:py-3.5">
            <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {t.currently}
            </span>
            <span className="mt-1 block font-display text-[17px] font-semibold tracking-tight text-ink sm:text-xl">
              {profile.currentCompany}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
