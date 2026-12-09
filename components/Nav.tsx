"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, cv, navSections } from "@/data/profile";
import { ui } from "@/data/ui";
import { LANGS, useLang } from "@/lib/i18n";
import { EASE } from "./motion";

/** EN / ES pill. The active language is filled; the other is a button. */
function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label={ui[lang].nav.language}
      className={`flex items-center rounded-full border border-line bg-surface/80 p-0.5 ${className}`}
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            onClick={() => setLang(l)}
            aria-pressed={active}
            aria-label={l === "en" ? "English" : "Español"}
            className={`rounded-full px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 sm:px-3 sm:text-[11.5px] ${
              active ? "bg-ink text-paper" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang } = useLang();
  const t = ui[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile sheet, and close it if the viewport
  // grows into the desktop nav.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      mq.removeEventListener("change", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-14 w-full max-w-content items-center justify-between rounded-full border pl-4 pr-2 transition-all duration-500 ease-soft sm:h-16 sm:pl-6 sm:pr-3 ${
          scrolled || open
            ? "border-line bg-paper/85 shadow-[0_10px_40px_-18px_rgba(16,16,16,0.35)] backdrop-blur-xl"
            : "border-line/70 bg-paper/70 shadow-[0_6px_28px_-20px_rgba(16,16,16,0.3)] backdrop-blur-lg"
        }`}
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="shrink-0 whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-ink sm:text-[17px]"
        >
          Nicolas Hurtado A<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navSections.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              className="group font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-body transition-colors hover:text-ink xl:text-[12px]"
            >
              <span className="mr-1.5 text-muted transition-colors group-hover:text-accent">
                0{i + 1}
              </span>
              {t[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch />
          <a
            href={cv[lang]}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-ink px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper shadow-[0_6px_18px_-8px_rgba(16,16,16,0.6)] transition-transform duration-300 ease-soft hover:scale-[1.04] sm:px-5 sm:py-3 sm:text-[12px]"
          >
            CV ↗
          </a>

          {/* mobile menu trigger — the desktop nav is hidden below md */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.closeMenu : t.openMenu}
            className="-mr-1.5 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ease-soft ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ease-soft ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            {/* scrim: dims the page under the sheet and closes it on tap */}
            <motion.button
              key="scrim"
              type="button"
              tabIndex={-1}
              aria-hidden
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="fixed inset-0 -z-10 h-[100svh] w-full cursor-default bg-paper/85 backdrop-blur-sm lg:hidden"
            />
            <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="absolute inset-x-3 top-[calc(100%+0.5rem)] max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl border border-line bg-paper px-2 shadow-[0_24px_60px_-28px_rgba(16,16,16,0.45)] sm:inset-x-5 lg:hidden"
          >
            <div className="px-4 py-2">
              {navSections.map((id, i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 border-b border-line/70 py-4 font-display text-lg font-semibold tracking-tight text-ink last:border-b-0"
                >
                  <span className="font-mono text-[11px] font-normal text-faint">
                    0{i + 1}
                  </span>
                  {t[id]}
                </a>
              ))}
              <div className="flex flex-wrap gap-x-6 gap-y-2 py-4 font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a href="#contact" onClick={() => setOpen(false)}>
                  {t.contact}
                </a>
              </div>
            </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
