"use client";

import { motion } from "framer-motion";
import { Activity, Bot, CheckCircle2, Clock3, Globe2 } from "lucide-react";

const signals = [
  {
    title: "Policy Harmonizer",
    detail: "Parsed 6,435 compliance clauses -> agent-executable instruction set",
    status: "Synced · 12s ago"
  },
  {
    title: "Incident Swarm",
    detail: "Clusters 840k Jira & ServiceNow tickets into resolution blueprints",
    status: "Drift detected · Remediated"
  },
  {
    title: "Revenue Co-Pilot",
    detail: "Auto-assembled playbooks from Salesforce, Gong & contract vault",
    status: "Live · Human feedback +AI"
  }
];

export function SignalPanel() {
  return (
    <section
      id="solutions"
      className="relative mx-auto mt-20 w-[90%] max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.06] via-slate-900/40 to-slate-950/80"
    >
      <div className="grid gap-12 p-10 lg:grid-cols-[1.2fr,0.8fr] lg:p-16">
        <div className="space-y-4">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.28em] text-slate-200">
            Signal-driven orchestration
          </span>
          <h2 className="font-display text-3xl tracking-tight text-white md:text-4xl lg:text-5xl">
            Every unstructured fragment becomes a governed step in your workflow graph.
          </h2>
          <p className="max-w-xl text-base text-slate-200/85">
            Orbital synthesizes documents, tickets, call transcripts, policy libraries, and system events into
            machine-readable intents. Agents gain memory, guardrails, and traceability automatically.
          </p>
          <div className="grid gap-6 pt-4">
            {signals.map((signal, idx) => (
              <motion.div
                key={signal.title}
                className="glass relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-6"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className="absolute right-4 top-4 h-16 w-16 rounded-full bg-sky-400/20 blur-2xl" />
                <div className="flex items-center gap-3">
                  <Activity className="h-4 w-4 text-sky-200" />
                  <h3 className="font-medium text-white">{signal.title}</h3>
                </div>
                <p className="mt-3 text-sm text-slate-200/80">{signal.detail}</p>
                <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-white/40">
                  <Clock3 className="h-3 w-3" />
                  {signal.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute -right-10 top-1/4 h-48 w-48 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/60">
            <Bot className="h-4 w-4 text-sky-300" />
            Agent telemetry feed
          </div>
          <div className="space-y-4 rounded-2xl border border-white/10 bg-black/50 p-6 text-sm">
            <div className="flex items-center justify-between text-white/80">
              <span>Decision Layer</span>
              <span className="text-xs uppercase tracking-[0.28em] text-sky-200">Real time</span>
            </div>
            <div className="space-y-3 text-slate-200/70">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  Guardrails satisfied
                </div>
                <p className="mt-2 text-xs">
                  SOC2 policy pack matched, sensitive fields masked, approvals routed to procurement ops.
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-3">
                  <Globe2 className="h-4 w-4 text-indigo-300" />
                  Multimodal context fused
                </div>
                <p className="mt-2 text-xs">
                  Contract redlines + Slack threads + call summaries fused into orchestrated knowledge units.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-xs uppercase tracking-[0.28em] text-white/40">
            Human oversight, policy compliance, and AI autonomy — reconciled.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
