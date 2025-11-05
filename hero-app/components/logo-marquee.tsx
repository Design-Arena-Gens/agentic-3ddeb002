const logos = ["AstraWorks", "Quantisys", "HelixBio", "Atlas Markets", "Cobalt Defense", "Nova Health"];

export function LogoMarquee() {
  return (
    <section className="relative mt-20 flex w-full justify-center">
      <div className="w-[90%] max-w-5xl rounded-full border border-white/10 bg-white/[0.02] px-6 py-4">
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.5em] text-white/40">
          <span className="text-white/60">Trusted by teams modernizing</span>
          {logos.map((logo) => (
            <span key={logo} className="text-white/30 transition hover:text-white/80">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
