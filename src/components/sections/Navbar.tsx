"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { navItems, profile } from "../../data/portfolioData";

import { cn } from "../../utils/classNames";
import { Button } from "../ui/Button";

function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = React.useState(sectionIds[0] ?? "");

  React.useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          );

        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        root: null,
        threshold: [0.25, 0.5, 0.75],
      }
    );

    for (const el of elements) observer.observe(el);
    observers.push(observer);

    return () => observers.forEach((o) => o.disconnect());
  }, [sectionIds]);

  return active;
}

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const active = useActiveSection(
    navItems.map((x) => x.href.replace("#", ""))
  );

  React.useEffect(() => {
    queueMicrotask(() => setOpen(false));
  }, [active]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={cn(
            "mt-3 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl",
            "shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_20px_60px_-30px_rgba(56,189,248,0.35)]"
          )}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            {/* Logo */}
            <Link
              href="#top"
              className="group inline-flex items-center gap-3"
              onClick={() => setOpen(false)}
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/20 via-fuchsia-400/20 to-indigo-400/20">
                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-cyan-300">
                  {initials}
                </div>
              </div>

              <div className="hidden sm:block">
                <div className="text-xl font-bold tracking-wide">
                  <span className="text-white">{profile.name}</span>
                </div>

                <div className="max-w-[260px] truncate text-[11px] uppercase tracking-[0.14em] text-white/50">
                  {profile.title}
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = active === id;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-3 py-2 text-sm transition",
                      "border border-transparent",
                      isActive
                        ? "bg-white/6 text-white border-white/10"
                        : "text-white/70 hover:text-white hover:bg-white/5 hover:border-white/10"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                variant="secondary"
                href="#contact"
                className="hidden lg:inline-flex"
              >
                Let’s Talk
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-2 text-white/90"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Mobile Nav */}
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-2 px-4 pb-4">
                {navItems.map((item) => {
                  const id = item.href.replace("#", "");
                  const isActive = active === id;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "rounded-2xl px-3 py-3 text-sm transition",
                        isActive
                          ? "bg-white/6 text-white border border-white/10"
                          : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent"
                      )}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="pt-2">
                  <Button
                    variant="secondary"
                    href="#contact"
                    className="w-full"
                  >
                    Let’s Talk
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </motion.header>
  );
}
