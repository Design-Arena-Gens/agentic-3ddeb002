"use client";

import { motion } from "framer-motion";
import { Database, Files, Workflow, ShieldCheck, Sparkles, Cpu } from "lucide-react";

const orbitItems = [
  { icon: Database, label: "Data Warehouses" },
  { icon: Files, label: "Unstructured Docs" },
  { icon: Workflow, label: "Process Maps" },
  { icon: ShieldCheck, label: "Governance Layer" }
];

const nodeItems = [
  {
    title: "Agent Playbooks",
    description: "Dynamic instructions fused with policy, context & state"
  },
  {
    title: "Multimodal Memory",
    description: "Vision, voice & text fused with time-aware embeddings"
  },
  {
    title: "Workflow Graph",
    description: "Composable steps mapped to approval chains & SLAs"
  }
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center justify-center gap-10 p-10">
      <div className="absolute inset-0 -z-10 rounded-[40px] bg-mesh-gradient opacity-60 blur-3xl" />
      <div className="relative grid min-h-[320px] w-full place-items-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-12 shadow-[0_0_140px_rgba(13,148,252,0.25)]">
        <motion.div
          className="relative flex h-40 w-40 items-center justify-center rounded-[36px] border border-white/20 bg-white/[0.08] backdrop-blur-xl"
          animate={{ boxShadow: ["0 0 0px rgba(56,189,248,0.4)", "0 0 80px rgba(59,130,246,0.45)"] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
        >
          <motion.div
            className="absolute inset-2 rounded-[28px] bg-gradient-to-br from-sky-400/30 via-blue-500/40 to-indigo-500/30"
            animate={{ rotate: [0, 6, -6, 0] }}
            transition={{ duration: 14, repeat: Infinity }}
          />
          <motion.div
            className="relative z-10 flex flex-col items-center gap-3 text-center"
            animate={{ y: [0, -4, 4, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-100">
              Live workflows
            </span>
            <div className="flex items-center gap-2 text-lg font-semibold text-sky-50">
              <Sparkles className="h-4 w-4 text-sky-200" />
              AI Control Plane
            </div>
            <p className="max-w-[12rem] text-xs text-slate-200/80">
              Every agent action observed, scored, and improved in real time.
            </p>
          </motion.div>
        </motion.div>
        <div className="pointer-events-none absolute inset-4 border border-white/5">
          <div className="absolute inset-0 border border-white/10" />
        </div>
        <motion.div
          className="absolute inset-2"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {orbitItems.map((item, index) => {
            const angle = (index / orbitItems.length) * Math.PI * 2;
            return (
              <motion.div
                key={item.label}
                className="absolute flex min-w-[170px] max-w-[180px] flex-col gap-2 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-left shadow-lg shadow-sky-500/10"
                style={{
                  top: `calc(50% + ${Math.sin(angle) * 160}px)`,
                  left: `calc(50% + ${Math.cos(angle) * 160}px)`,
                  transform: "translate(-50%, -50%)"
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                  <item.icon className="h-4 w-4 text-sky-300" />
                  {item.label}
                </div>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <p className="text-[11px] text-slate-300">
                  Mapped into governed knowledge atoms with lineage intact.
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className="grid w-full gap-4 lg:grid-cols-3">
        {nodeItems.map((node, index) => (
          <motion.div
            key={node.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-6"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 + index * 0.15, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-500/20 blur-3xl transition group-hover:scale-110"
              animate={{ opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Cpu className="h-4 w-4 text-sky-300" />
              {node.title}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-200/90">{node.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
