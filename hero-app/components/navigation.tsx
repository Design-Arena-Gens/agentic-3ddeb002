import Link from "next/link";

const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Solutions", href: "#solutions" },
  { label: "Security", href: "#security" },
  { label: "Resources", href: "#resources" }
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-40 flex w-full justify-center">
      <div className="mt-8 w-[90%] max-w-6xl rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-lg">
        <div className="flex items-center justify-between gap-4 text-sm text-slate-100">
          <Link href="/" className="flex items-center gap-2 font-display text-lg tracking-tight">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 via-sky-400 to-amber-300">
              <span className="h-3 w-3 rounded-full bg-white/80 shadow-[0_0_18px_rgba(255,255,255,0.9)]" />
            </span>
            Orbital Intelligence
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-white/80"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link href="#demo" className="hidden text-white/70 transition hover:text-white md:block">
              Talk to an architect
            </Link>
            <Link
              href="#demo"
              className="rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-blue-500/30 transition hover:shadow-blue-400/50"
            >
              Launch Pilot
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
