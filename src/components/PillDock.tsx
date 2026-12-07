"use client";

/**
 * The Pill — DESIGN_SPEC §4 behavior contract.
 * Static frosted glass; click navigates; Contact opens a spring sheet upward
 * with Esc + focus trap + focus return; reduced-motion disables the spring.
 * backdrop-filter is NEVER animated (static value, one raster).
 *
 * Presence note: exit-unmount is managed manually (mounted flag + guaranteed
 * timer) — motion 15 / React 19.3 AnimatePresence exit-completion proved
 * unreliable in Gate A testing; this removes the dependency on it.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { contact } from "@/lib/records";
import { effectsStore } from "@/lib/effectsStore";
import { resume } from "@/lib/assets";

type NavItem = { href: string; label: string; icon: React.ReactNode };

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 9.5 10 3.5l7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 9v7.5h10V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function RecordsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="13" height="13" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 7.5h7M6.5 10.5h7M6.5 13.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function ArchiveIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="13" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 8.5v7h10v-7M8.5 11.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function NotesIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 3.5h9L16.5 7v9.5H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M13 3.5V7h3.5M6.5 10.5h7M6.5 13.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function AboutIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="6.5" r="2.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.5 16.5c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function StampIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10.5h12v6H4zM6 10.5c0-2.2.9-3.4 2-3.9C8.6 5 8.2 3.5 10 3.5s1.4 1.5 2 3.1c1.1.5 2 1.7 2 3.9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

const NAV: NavItem[] = [
  { href: "/", label: "Home", icon: <HomeIcon /> },
  { href: "/#records", label: "Records", icon: <RecordsIcon /> },
  { href: "/archive", label: "Archive", icon: <ArchiveIcon /> },
  { href: "/notes", label: "Notes", icon: <NotesIcon /> },
  { href: "/about", label: "About", icon: <AboutIcon /> },
];

const SPRING = { type: "spring" as const, stiffness: 420, damping: 30 };
const EXIT_TWEEN = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

export default function PillDock() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const effectsOn = useSyncExternalStore(
    effectsStore.subscribe,
    effectsStore.get,
    () => true,
  );
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hash, setHash] = useState("");
  const [copied, setCopied] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef(0);

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync(); // re-sync on every pathname change: pushState fires no hashchange
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  // Open implies mounted, adjusted during render (no effect cascade).
  if (open && !mounted) setMounted(true);

  // Close the sheet on route change — adjusted during render.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const openSheet = useCallback(() => {
    setOpen(true);
  }, []);

  const closeSheet = useCallback(() => {
    setOpen(false);
  }, []);

  // Guaranteed unmount: runs for EVERY close path (toggle, Esc, X, scrim,
  // route change, reduced motion) — no reliance on animation completion.
  useEffect(() => {
    if (open || !mounted) return;
    const t = window.setTimeout(() => setMounted(false), reduced ? 0 : 340);
    return () => window.clearTimeout(t);
  }, [open, mounted, reduced]);

  // Focus trap + Esc + focus management while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const focusables = () =>
      Array.from(
        sheetRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        ) ?? []
      );
    focusables()[0]?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSheet();
        triggerRef.current?.focus();
        return;
      }
      if (e.key === "Tab") {
        const list = focusables();
        if (list.length === 0) return;
        if (!sheetRef.current?.contains(document.activeElement)) {
          e.preventDefault();
          list[0].focus({ preventScroll: true });
          return;
        }
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(copyTimer.current);
    };
  }, [open, closeSheet]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && hash !== "#records";
    if (href === "/#records")
      return (
        (pathname === "/" && hash === "#records") || pathname.startsWith("/work")
      );
    return pathname === href;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — the mailto link remains */
    }
  };

  return (
    <>
      {/* Scrim — click closes; fades with the sheet */}
      {mounted && (
        <motion.div
          aria-hidden="true"
          onClick={() => {
            closeSheet();
            triggerRef.current?.focus();
          }}
          className="fixed inset-0 z-40 cursor-default bg-paper/70"
          style={{ pointerEvents: open ? "auto" : "none" }}
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={reduced || !effectsOn ? { duration: 0 } : { duration: 0.16 }}
        />
      )}

      {/* Contact sheet — springs up, tweens out; unmount guaranteed by timer.
          The OUTER div owns placement (incl. the -translate-y-1/2 centering);
          motion animates the INNER div only — an inline transform on the same
          element would clobber the Tailwind translate and drop the sheet low
          (the unclickable-X report). */}
      {mounted && (
        <div
          className="fixed z-50
            left-3 right-3 bottom-[calc(env(safe-area-inset-bottom)+76px)]
            sm:left-1/2 sm:right-auto sm:bottom-auto sm:top-1/2 sm:w-[340px] sm:-translate-x-1/2 sm:-translate-y-1/2"
        >
        <motion.div
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Contact"
          aria-hidden={!open}
          inert={!open}
          className="sheet rounded-lg p-5 shadow-[0_10px_36px_rgba(29,26,22,0.10)]"
          style={{ pointerEvents: open ? "auto" : "none" }}
          initial={reduced || !effectsOn ? false : { opacity: 0, y: 14, scale: 0.98 }}
          animate={
            open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.98 }
          }
          transition={
            reduced || !effectsOn
              ? { duration: 0 }
              : open
                ? SPRING
                : EXIT_TWEEN
          }
          onAnimationComplete={() => {
            if (!open) setMounted(false);
          }}
        >
          <p className="meta mb-4 pr-8 pl-8 text-center">Contact — The Registrar</p>
          <button
            onClick={() => {
              closeSheet();
              triggerRef.current?.focus();
            }}
            aria-label="Close contact sheet"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-ink/40 text-ink/70 hover:border-ink hover:text-ink"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <div className="flex flex-col items-center gap-2.5">
            <a
              href={`mailto:${contact.email}`}
              className="ledger-row w-full rounded py-2.5 text-center font-display text-lg"
            >
              {contact.email}
            </a>
            <div className="flex justify-center gap-2">
              <button
                onClick={copyEmail}
                className="ledger-row flex h-11 flex-1 items-center justify-center rounded-full bg-ink px-4 font-meta text-[11px] uppercase tracking-[0.12em] text-paper hover:bg-ink/85"
              >
                {copied ? "Copied" : "Copy"}
              </button>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="ledger-row flex h-11 flex-1 items-center justify-center rounded-full border border-ink/40 px-3 font-meta text-[11px] uppercase tracking-[0.12em] text-ink/80 hover:border-ink"
              >
                GitHub
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="ledger-row flex h-11 flex-1 items-center justify-center rounded-full border border-ink/40 px-3 font-meta text-[11px] uppercase tracking-[0.12em] text-ink/80 hover:border-ink"
              >
                LinkedIn
              </a>
            </div>
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="ledger-row flex h-11 w-full items-center justify-center rounded-full border border-ink/40 px-4 font-meta text-[11px] uppercase tracking-[0.12em] text-ink/80 hover:border-ink"
            >
              Resume (PDF)
            </a>
          </div>
        </motion.div>
        </div>
      )}

      {/* The dock — bottom bar (mobile) / right-side ledger rail (desktop) */}
      <nav
        aria-label="Primary"
        data-sheet-open={open}
        className="dock dock-enter fixed z-50 bottom-0 left-0 right-0 rounded-none border-x-0 border-b-0
          sm:bottom-auto sm:left-auto sm:right-3 sm:top-1/2 sm:-translate-y-1/2 sm:rounded-[2px] sm:border-x sm:border-b"
      >
        <ul
          className="flex items-stretch justify-around
            px-1 py-1
            sm:flex-col sm:gap-1 sm:px-1.5 sm:py-1.5"
        >
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href} className="flex-1 sm:flex-none">
                <Link
                  href={item.href}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => {
                    // Same-route clicks: Next no-ops, so handle them by hand.
                    if (item.href === "/" && pathname === "/") {
                      e.preventDefault();
                      window.scrollTo({ top: 0 });
                      history.replaceState(null, "", window.location.pathname);
                      setHash("");
                    } else if (item.href === "/#records" && pathname === "/") {
                      e.preventDefault();
                      document.getElementById("records")?.scrollIntoView();
                      history.replaceState(null, "", "#records");
                      setHash("#records");
                    }
                  }}
                  className="group relative flex w-full flex-col items-center justify-center gap-0.5 h-11 sm:h-11 sm:w-11 sm:flex-row rounded-full text-ink/80 hover:text-ink"
                >
                  <span className="dock-icon [&>svg]:size-5" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span
                    aria-hidden="true"
                    className="dock-label hidden font-meta text-[10px] uppercase tracking-[0.1em]
                      sm:pointer-events-none sm:block sm:absolute sm:right-full sm:mr-2.5 sm:top-1/2 sm:-translate-y-1/2 sm:whitespace-nowrap
                      sm:rounded sm:bg-raised sm:border sm:border-line sm:px-2 sm:py-1
                      sm:opacity-0 sm:transition-opacity sm:duration-150
                      sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                  >
                    {"\u00a70"}
                    {NAV.indexOf(item) + 1} {item.label}
                  </span>
                  {active && !open && (
                    <motion.span
                      layoutId="dock-active-dot"
                      aria-hidden="true"
                      transition={
                      reduced || !effectsOn
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 30 }
                    }
                      className="absolute left-1/2 top-[3px] -ml-[3px] w-1.5 h-1.5 rounded-full bg-stamp sm:left-[2.5px] sm:top-1/2 sm:ml-0 sm:-translate-y-1/2"
                    />
                  )}
                </Link>
              </li>
            );
          })}
          <li className="flex-1 sm:flex-none sm:my-1 sm:ml-0 sm:pl-0 border-l border-line sm:border-l-0 sm:border-t sm:pt-1.5">
            <button
              ref={triggerRef}
              onClick={() => (open ? closeSheet() : openSheet())}
              aria-label="Contact"
              aria-expanded={open}
              aria-haspopup="dialog"
              className="group relative flex w-full flex-col items-center justify-center gap-0.5 h-11 sm:h-11 sm:w-11 sm:flex-row rounded-full text-stamp hover:text-stamp/80"
            >
              <span className="dock-icon [&>svg]:size-5" aria-hidden="true">
                <StampIcon />
              </span>
              {open && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-stamp"
                />
              )}
              <span
                aria-hidden="true"
                className="dock-label hidden font-meta text-[10px] uppercase tracking-[0.1em] sm:pointer-events-none sm:block sm:absolute sm:right-full sm:mr-2.5 sm:top-1/2 sm:-translate-y-1/2 sm:whitespace-nowrap
                  sm:rounded sm:bg-raised sm:border sm:border-line sm:px-2 sm:py-1
                  sm:opacity-0 sm:transition-opacity sm:duration-150
                  sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
              >
                Contact
              </span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
