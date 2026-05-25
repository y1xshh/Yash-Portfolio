"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { navItems, portfolioProfile, socials } from "../data/portfolioData";
import { Button } from "../components/ui/Button";

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm text-white/70">© {year} {portfolioProfile.name}. {portfolioProfile.footerTagline}</div>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-white/50">
              {navItems.map((i) => (
                <Link key={i.href} href={i.href} className="hover:text-white/80 transition">
                  {i.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/55">
              {socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white/80 transition"
                >
                  {social.name}
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" href="#contact" className="hidden sm:inline-flex">
              Let’s Talk
            </Button>

            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 320, damping: 20 }}>
              <Button variant="secondary" href="#top" className="px-4">
                <ArrowUpRight className="h-4 w-4" />
                Back to top
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}

