import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import templeAerial from "@/assets/temple-aerial.jpg";

const navItems = [
  { to: "/", label: "முகப்பு", sub: "Home" },
  { to: "/temple-history", label: "வரலாறு", sub: "History" },
  { to: "/sthala-puranam", label: "புராணம்", sub: "Puranam" },
  { to: "/temple-structure", label: "அமைப்பு", sub: "Structure" },
  { to: "/events", label: "நிகழ்ச்சிகள்", sub: "Events" },
  { to: "/festivals", label: "விழாக்கள்", sub: "Festivals" },
  { to: "/priest", label: "அர்ச்சகர்", sub: "Priest" },
  { to: "/donate", label: "தானம்", sub: "Donate" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative-z sticky top-0 z-50 backdrop-blur-md bg-parchment/80 border-b border-brass/30">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 rounded-full overflow-hidden shadow-brass ring-1 ring-brass/30">
            <img src={templeAerial} alt="Murugan Temple" className="h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          </div>
          <div className="leading-tight">
            <div className="font-tamil text-lg font-bold text-ink">ஸ்ரீ முருகன் ஆலயம்</div>
            <div className="font-display italic text-xs text-brass-deep tracking-widest">SRI MURUGAN TEMPLE</div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-vermillion bg-brass/10" }}
              className="px-2.5 py-2 rounded-full text-sm font-tamil-sans font-medium text-ink/80 hover:text-vermillion hover:bg-brass/10 transition-all whitespace-nowrap"
            >
              <div className="text-left">
                <span className="block font-tamil text-[0.92rem]">{item.label}</span>
                <span className="block font-display text-[0.65rem] uppercase tracking-[0.28em] text-brass-deep">{item.sub}</span>
              </div>
            </Link>
          ))}
        </nav>

        <button
          className="xl:hidden p-2 rounded-md border border-brass/40 text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-brass/30 bg-parchment/95 backdrop-blur">
          <nav className="px-5 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-vermillion bg-brass/10" }}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-md font-tamil text-base text-ink/85 hover:bg-brass/10"
              >
                {item.label}
                <span className="ml-2 font-display italic text-xs text-brass-deep">/ {item.sub}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
