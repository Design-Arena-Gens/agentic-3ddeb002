"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkle, ShieldCheck, Workflow } from "lucide-react";
import Link from "next/link";

const proofPoints = [
  {
    metric: "96%",
    label: "reduction in manual triage",
    highlight: "Fortune 100 support org"
  },
  {
    metric: "12M",
    label: "documents orchestrated",
    highlight: "Global asset manager"
  },
  {
    metric: "45",
    label: "regulated markets compliant",
    highlight: "Banking, pharma, defense"
  }
];

export function HeroSection() {
  return (
    <section className="mx-auto w-[90%] max-w-6xl pt-24">
      <div className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div className="space-y-8">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-1 text-xs uppercase tracking-[0.32em] text-white/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <Sparkle className="h-3 w-3 text-sky-300" />
            Workflow intelligence for next-gen AI
          </motion.div>
          <motion.h1
            className="font-display text-4xl leading-tight tracking-tighter text-white md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Orchestrate enterprise knowledge into trusted AI workflows.
          </motion.h1>
          <motion.p
            className="max-w-xl text-lg leading-relaxed text-slate-200/85"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Orbital Intelligence ingests your unstructured systems, understands context, and composes workflow
            intelligence your AI agents can execute with governance, auditability, and human alignment.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-4 text-sm font-semibold text-slate-200/80"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <ShieldCheck className="h-4 w-4 text-sky-300" />
              SOC2, ISO, FedRAMP roadmap
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <Workflow className="h-4 w-4 text-sky-300" />
              Agent + human co-pilots
            </div>
          </motion.div>
          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
          >
            <Link
              href="#demo"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:shadow-blue-400/60"
            >
              Launch a governed agent pilot
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link
              href="#resources"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm text-white/70 transition hover:border-white/30 hover:text-white"
            >
              Explore architecture brief
            </Link>
          </motion.div>
          <motion.div
            className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.05] p-6 text-sm sm:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            {proofPoints.map((point) => (
              <div key={point.label} className="space-y-1">
                <div className="font-display text-3xl text-white">{point.metric}</div>
                <div className="text-slate-200/70">{point.label}</div>
                <div className="text-xs uppercase tracking-[0.28em] text-white/40">{point.highlight}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
