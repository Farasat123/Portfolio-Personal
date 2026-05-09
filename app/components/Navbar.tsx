"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "certifications",
  "education",
  "contact",
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-40">
      <div
        className={`mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 transition sm:px-8 sm:py-4 lg:px-12 ${
          scrolled
            ? "rounded-b-2xl border border-slate-200/70 bg-white/80 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-950/80"
            : "bg-transparent"
        }`}
      >
        <a href="#home" className="text-xs font-semibold tracking-[0.16em] sm:text-sm sm:tracking-[0.2em]">
          FARASAT
        </a>
        <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300 lg:flex">
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={`transition hover:text-slate-900 dark:hover:text-white ${
                active === section
                  ? "text-slate-900 dark:text-white"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {section}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-white"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="max-h-[70vh] overflow-y-auto border-t border-slate-200/70 bg-white/90 px-4 py-5 backdrop-blur lg:hidden sm:px-6 sm:py-6 dark:border-white/10 dark:bg-slate-950/90">
          <div className="flex flex-col gap-4 text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className={`transition hover:text-slate-900 dark:hover:text-white ${
                  active === section
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 dark:text-slate-400"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {section}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
