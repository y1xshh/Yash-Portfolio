"use client";

import * as React from "react";
import { Mail, Phone, Link, GitBranch, X as XIcon } from "lucide-react";

import { contact } from "../data/portfolioData";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Button } from "../components/ui/Button";
import { Reveal } from "../components/sections/Reveal";

const socials = [
  { name: "GitHub", href: "#", Icon: GitBranch },
  { name: "LinkedIn", href: "#", Icon: Link },
  { name: "X", href: "#", Icon: XIcon },
] as const;

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <SectionTitle eyebrow="Contact" title="Let’s build something premium" />
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              This is a UI-only contact form. No backend, no APIs—just a clean and responsive
              premium layout.
            </p>

            <div className="mt-7 grid gap-4">
              <Reveal>
                <Card className="p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                      <Mail className="h-5 w-5 text-cyan-200/80" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.25em] text-white/50">Email</div>
                      <div className="mt-1 text-sm font-semibold text-white/90">
                        {contact.email}
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>

              <Reveal delay={0.06}>
                <Card className="p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                      <Phone className="h-5 w-5 text-cyan-200/80" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.25em] text-white/50">Phone</div>
                      <div className="mt-1 text-sm font-semibold text-white/90">
                        {contact.phone}
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>

              <Reveal delay={0.12}>
                <Card className="p-5 sm:p-6">
                  <div className="text-xs uppercase tracking-[0.25em] text-white/50">Social</div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {socials.map((s) => (
                      <Button
                        key={s.name}
                        href={s.href}
                        variant="secondary"
                        className="flex items-center justify-center gap-2"
                        size="md"
                        aria-label={`${s.name} link`}
                      >
                        <s.Icon className="h-4 w-4" />
                        {s.name}
                      </Button>
                    ))}
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>

          <Reveal className="lg:sticky lg:top-24" delay={0.04}>
            <Card className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-white/90 font-semibold">Send a message</div>
                  <div className="mt-1 text-sm text-white/60">UI-only form (no submission)</div>
                </div>
              </div>

              <form className="mt-6 grid gap-4">
                <label className="grid gap-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-white/50">Name</span>
                  <input
                    className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white/90 placeholder:text-white/30 outline-none focus:border-cyan-200/30 focus:ring-2 focus:ring-cyan-200/20"
                    placeholder="Your name"
                    name="name"
                    type="text"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-white/50">Email</span>
                  <input
                    className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white/90 placeholder:text-white/30 outline-none focus:border-cyan-200/30 focus:ring-2 focus:ring-cyan-200/20"
                    placeholder="you@example.com"
                    name="email"
                    type="email"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-white/50">Message</span>
                  <textarea
                    className="min-h-[140px] resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 placeholder:text-white/30 outline-none focus:border-cyan-200/30 focus:ring-2 focus:ring-cyan-200/20"
                    placeholder="Tell me about your project..."
                    name="message"
                  />
                </label>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-2">
                  <div className="text-xs text-white/50">
                    By sending, you agree to UI-only demo behavior.
                  </div>
                  <Button variant="primary" href="#top">
                    Preview
                  </Button>
                </div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

