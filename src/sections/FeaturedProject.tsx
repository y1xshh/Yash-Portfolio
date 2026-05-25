"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

export default function FeaturedProject() {
  return (
    <section
      id="featured-project"
      className="py-24 px-6 md:px-10 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-400 mb-3">
            Featured Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            University Management System
          </h2>

          <p className="mt-5 text-zinc-400 max-w-3xl leading-relaxed">
            A full-stack university management platform focused on
            student registration, CMS administration, authentication,
            role management, dashboard analytics, and scalable backend APIs.
          </p>
        </div>

        {/* Featured Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-10 items-center"
        >
          {/* Left Side */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              {[
                "React",
                "TypeScript",
                "Node.js",
                "Express",
                "MongoDB",
                "REST APIs",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="space-y-4 text-zinc-400 leading-relaxed">
              <p>
                Built scalable modules for student onboarding,
                registration workflows, CMS controls, and secure
                authentication systems.
              </p>

              <p>
                Designed reusable frontend architecture with modern UI,
                responsive layouts, and backend-driven dynamic data handling.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-medium hover:scale-105 transition"
              >
                Live Demo
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-700 text-white hover:bg-zinc-900 transition"
              >
                GitHub
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="rounded-3xl border border-zinc-800 overflow-hidden bg-zinc-900">
              <Image
                src="/projects/university-management.png"
                alt="University Management System"
                width={960}
                height={640}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
