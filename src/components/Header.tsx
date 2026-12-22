"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { links } from "@/lib/content";

const items = [
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Thesis", "#thesis"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = document.getElementById("terminal");
      setSolid(!!next && next.getBoundingClientRect().top < 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solid || open ? "bg-night" : ""}`}>
      <div className="shell flex h-18 items-center justify-between">
        <a href="#main" aria-label="Shahriar Sakib, back to top" className="flex items-center gap-3 font-medium">
          <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
            <path d="M7 24h9V8h9" fill="none" stroke="#ff6b35" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="7" cy="24" r="4" fill="#f3eee4" />
            <circle cx="25" cy="8" r="4" fill="#f3eee4" />
          </svg>
        </a>

        <nav aria-label="Main" className="hidden gap-9 md:flex">
          {items.map(([label, href]) => (
            <a key={href} href={href} className="reveal-line py-1 font-mono text-sm uppercase">
              {label}
            </a>
          ))}
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-3 grid size-12 place-items-center md:hidden"
        >
          {open ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="shell flex h-[calc(100svh-4.5rem)] flex-col justify-center gap-5 bg-night pb-20 md:hidden">
          {items.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="display text-[2.25rem] uppercase">
              {label}
            </a>
          ))}
          <a href={links.resume} target="_blank" rel="noopener noreferrer" className="display text-[2.25rem] text-signal uppercase">
            View CV
          </a>
        </nav>
      )}
    </header>
  );
}
