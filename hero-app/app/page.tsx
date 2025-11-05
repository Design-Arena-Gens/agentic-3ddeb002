import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { HeroVisual } from "@/components/hero-visual";
import { LogoMarquee } from "@/components/logo-marquee";
import { ValuePillars } from "@/components/value-pillars";
import { SignalPanel } from "@/components/signal-panel";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950">
      <div className="absolute inset-x-10 top-[-120px] h-[480px] rounded-full bg-sky-500/25 blur-[160px]" />
      <Navigation />
      <main className="flex flex-col items-center justify-start pb-24">
        <HeroSection />
        <Suspense fallback={null}>
          <HeroVisual />
        </Suspense>
        <LogoMarquee />
        <ValuePillars />
        <SignalPanel />
        <section
          id="demo"
          className="mt-20 flex w-full justify-center px-4 text-center md:mt-28 md:px-0"
        >
          <div className="w-full max-w-4xl space-y-6 rounded-[32px] border border-white/10 bg-white/[0.04] px-10 py-14">
            <h2 className="font-display text-3xl tracking-tight text-white md:text-4xl">
              Deploy your first AI workflow in under 30 days.
            </h2>
            <p className="text-base text-slate-200/80 md:text-lg">
              We orchestrate pilots with your redlines, identity infrastructure, and systems of record. Our
              architecture teams bring AI agents to production with the compliance, observability, and trust your
              stakeholders demand.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <a
                href="https://cal.com"
                className="rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:shadow-blue-400/60"
              >
                Book a systems blueprint session
              </a>
              <a
                href="mailto:hello@orbital-intelligence.ai"
                className="rounded-full border border-white/15 px-6 py-3 text-white/70 transition hover:border-white/40 hover:text-white"
              >
                Download integration checklist
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer
        id="resources"
        className="mt-24 flex w-full justify-center border-t border-white/5 py-12 text-xs uppercase tracking-[0.3em] text-white/40"
      >
        Orbital Intelligence © {new Date().getFullYear()} · Built for regulated enterprise AI
      </footer>
    </div>
  );
}
