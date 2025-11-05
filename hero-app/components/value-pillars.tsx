"use client";

import { motion } from "framer-motion";
import { Shield, Workflow, BrainCircuit, LineChart } from "lucide-react";

const pillars = [
  {
    icon: BrainCircuit,
    title: "Semantic Fabric",
    description:
      "Unified vector + symbolic knowledge graph aligns every document, event, and policy into actionable state."
  },
  {
    icon: Workflow,
    title: "Adaptive Playbooks",
    description:
      "Auto-synthesized workflows that update with your systems, embedded guardrails, and human-in-the-loop checkpoints."
  },
  {
    icon: Shield,
    title: "Enterprise Trust Layer",
    description:
      "Granular permissions, encrypted memory, SOC2-aligned audit trails, and deterministic traceability."
  },
  {
    icon: LineChart,
    title: "Operational Intelligence",
    description:
      "Observability for every agent, KPI heatmaps, and scenario planning in a single control plane."
  }
];

export function ValuePillars() {
  return (
    <section
      id="platform"
      className="relative mx-auto flex w-[90%] max-w-6xl flex-col gap-10 rounded-[40px] border border-white/10 bg-white/[0.03] px-8 py-16 backdrop-blur-3xl md:px-12"
    >
      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <motion.div
        className="flex flex-col gap-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="max-w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.28em] text-slate-200">
          Why Orbital
        </span>
        <div className="space-y-3">
          <h2 className="font-display text-3xl tracking-tighter md:text-4xl lg:text-5xl">
            Ship governed, multi-agent workflows in weeks — not quarters.
          </h2>
          <p className="max-w-2xl text-base text-slate-200/80 md:text-lg">
            We harmonize unstructured knowledge, operational data, and human intent into a single network that
            powers autonomous and collaborative AI across every enterprise function.
          </p>
        </div>
      </motion.div>
      <div className="grid gap-6 md:grid-cols-2">
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-white/[0.01] p-6 transition"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="absolute right-6 top-6 h-16 w-16 rounded-full bg-sky-500/15 blur-2xl" />
            <pillar.icon className="h-6 w-6 text-sky-200" />
            <h3 className="mt-6 font-display text-xl text-white">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-200/80">{pillar.description}</p>
            <div className="mt-6 h-px w-1/2 bg-gradient-to-r from-sky-300/0 via-sky-300/50 to-sky-300/0" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
