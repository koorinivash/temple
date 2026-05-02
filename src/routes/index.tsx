import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import gopuram from "@/assets/temple-gopuram.jpg";
import deepam from "@/assets/temple-deepam.jpg";
import manuscript from "@/assets/temple-manuscript.jpg";
import carvings from "@/assets/temple-carvings.jpg";
import pooja from "@/assets/temple-pooja.jpg";
import festival from "@/assets/temple-festival.jpg";
import priest from "@/assets/temple-priest.jpg";
import donation from "@/assets/temple-donation.jpg";
import kolam from "@/assets/kolam-ornament.png";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ஸ்ரீ முருகன் ஆலயம் — Murugan Temple" },
      { name: "description", content: "கோவில் வரலாறு, ஸ்தல புராணம், ஆலய அமைப்பு, விழாக்கள் மற்றும் ஆன்லைன் தான வசதி - முருகன் ஆலயத்திற்கு." },
      { property: "og:title", content: "ஸ்ரீ முருகன் ஆலயம் — Murugan Temple" },
      { property: "og:description", content: "Discover Murugan temple history, sacred lore, architecture, festivals and donations." },
    ],
  }),
  component: Index,
});

const sections = [
  { to: "/temple-history" as const, tamil: "கோவில் வரலாறு", en: "Temple History", desc: "சிறப்புகள், முக்கிய நிகழ்வுகள் மற்றும் காலப்பதிவுகள்", image: gopuram },
  { to: "/sthala-puranam" as const, tamil: "ஸ்தல புராணம்", en: "Sthala Puranam", desc: "ஆன்மீக முக்கியத்துவம், புராணக் கதைகள்", image: manuscript },
  { to: "/temple-structure" as const, tamil: "ஆலய அமைப்பு", en: "Temple Structure", desc: "கோபுரம், மண்டபம், சன்னதி விவரங்கள்", image: carvings },
  { to: "/events" as const, tamil: "நிகழ்ச்சிகள்", en: "Events", desc: "தினசரி பூஜை, சிறப்பு நிகழ்வுகள், அறிவிப்புகள்", image: pooja },
  { to: "/festivals" as const, tamil: "விழாக்கள்", en: "Festivals", desc: "வரவிருக்கும் விழாக்கள், தரிசன வேளைகள்", image: festival },
  { to: "/priest" as const, tamil: "அர்ச்சகர் & நிர்வாகம்", en: "Priest & Admin", desc: "அர்ச்சகர் விவரம், தொடர்பு, நிர்வாகம்", image: priest },
  { to: "/donate" as const, tamil: "ஆன்லைன் தானம்", en: "Online Donation", desc: "UPI / QR மூலம் பாதுகாப்பான தானம்", image: donation },
];

function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* HERO */}
      <section className="relative-z overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={deepam} alt="" aria-hidden className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-parchment via-parchment/70 to-parchment" />
        </div>
        <img src={kolam} alt="" aria-hidden className="absolute right-0 top-10 w-[40rem] opacity-20 animate-spin-slow pointer-events-none" />

        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 pt-12 sm:pt-16 lg:pt-24 pb-16 sm:pb-24 lg:pb-32 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="tamil-chip">Est. ஆதி காலம் · Sacred Murugan Heritage</span>
            <h1 className="mt-5 sm:mt-6 font-tamil text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold text-ink leading-[1.05] max-w-3xl">
              பாரம்பரியத்தின்<br />
              <span className="text-vermillion">புனிதத் தலம்</span>
            </h1>
            <p className="mt-3 font-display italic text-xl sm:text-2xl lg:text-3xl text-brass-deep">A living chronicle of devotion</p>
            <p className="mt-6 sm:mt-8 max-w-xl font-tamil-sans text-base sm:text-lg text-ink/75 leading-relaxed">
              நூற்றாண்டுகளாக பக்தர்களின் பிரார்த்தனையை ஏற்று, ஞானத்தையும் அருளையும் வழங்கி வரும்
              இந்த புனித தலத்தின் வரலாறையும், ஸ்தல புராணத்தையும், ஆலய அமைப்பையும் கண்டறியுங்கள்.
            </p>
            <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/temple-history"
                className="group inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 rounded-full bg-gradient-sunset text-parchment font-tamil font-semibold text-sm sm:text-base shadow-brass hover:shadow-temple transition-all"
              >
                வரலாற்றை அறியுங்கள்
                <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
              </Link>
              <Link
                to="/sthala-puranam"
                className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 rounded-full border-2 border-brass-deep text-ink font-tamil font-semibold text-sm sm:text-base hover:bg-brass/10 transition-all"
              >
                ஸ்தல புராணம்
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-float-slow max-w-md mx-auto lg:max-w-none w-full">
            <div className="absolute -inset-8 bg-gradient-sunset rounded-full blur-3xl opacity-30" />
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-temple border-2 border-brass/40">
              <img src={gopuram} alt="ஆலய கோபுரம்" className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-ink to-transparent">
                <div className="font-display italic text-brass text-xs sm:text-sm tracking-widest">RAJA GOPURAM</div>
                <div className="font-tamil text-parchment text-xl sm:text-2xl font-bold mt-1">இராஜ கோபுரம்</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS GRID */}
      <section className="relative-z mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="ornament-divider mb-6">
          <span className="font-display italic text-xs sm:text-sm tracking-[0.3em]">CHAPTERS · அத்தியாயங்கள்</span>
        </div>
        <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink max-w-3xl mx-auto leading-tight">
          மூன்று புனித பகுதிகள்
        </h2>
        <p className="text-center mt-3 sm:mt-4 font-display italic text-lg sm:text-xl text-brass-deep">Three sacred chapters</p>

        <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {sections.map((s, i) => (
            <Link
              key={s.to}
              to={s.to}
              className={`group relative overflow-hidden rounded-2xl border border-brass/30 bg-card hover:shadow-temple transition-all duration-500 ${i % 3 === 1 ? "lg:translate-y-8" : ""}`}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.en}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              </div>
              <div className="absolute top-5 right-5 flex items-start justify-end">
                <span className="h-10 w-10 rounded-full bg-parchment/95 flex items-center justify-center text-vermillion group-hover:bg-vermillion group-hover:text-parchment transition-colors">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <div className="font-display italic text-brass text-xs sm:text-sm tracking-widest">{s.en.toUpperCase()}</div>
                <div className="font-tamil text-2xl sm:text-3xl text-parchment font-bold mt-1">{s.tamil}</div>
                <p className="mt-2 font-tamil-sans text-parchment/75 text-xs sm:text-sm">{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
