import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import pooja from "@/assets/temple-pooja.jpg";
import festival from "@/assets/temple-festival.jpg";
import { Clock, Calendar, Sparkles, Bell } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "நிகழ்ச்சிகள் & சேவைகள் — Events & Activities" },
      { name: "description", content: "தினசரி பூஜை விவரங்கள், சிறப்பு நிகழ்வுகள் மற்றும் விழா அறிவிப்புகள்." },
      { property: "og:title", content: "Temple Events & Activities" },
      { property: "og:description", content: "Daily pooja, special events, and festival announcements." },
    ],
  }),
  component: EventsPage,
});

const dailyPooja = [
  { time: "5:30 AM", tamil: "உஷத்காலம்", en: "Ushatkalam", desc: "சுப்ரபாதம் & விழிப்பூட்டுதல்" },
  { time: "8:00 AM", tamil: "காலசந்தி", en: "Kalasanthi", desc: "காலை அபிஷேகம் & அலங்காரம்" },
  { time: "12:00 PM", tamil: "உச்சிக்காலம்", en: "Uchikalam", desc: "மதிய நைவேத்தியம் & தீபாராதனை" },
  { time: "6:00 PM", tamil: "சாயரட்சை", en: "Sayarakshai", desc: "மாலை தீபாராதனை" },
  { time: "8:30 PM", tamil: "அர்த்தஜாம", en: "Arthajama", desc: "ஏகாந்த சேவை & கதவு மூடல்" },
];

const specialEvents = [
  { date: "மே 12", tamil: "மாதாந்திர அபிஷேகம்", en: "Monthly Abhishekam", tag: "Recurring" },
  { date: "மே 18", tamil: "ருத்ர ஹோமம்", en: "Rudra Homam", tag: "Special" },
  { date: "மே 24", tamil: "அன்னதான சேவை", en: "Annadhanam Seva", tag: "Community" },
  { date: "ஜூன் 02", tamil: "சத்யநாராயண பூஜை", en: "Satyanarayana Pooja", tag: "Pooja" },
];

const announcements = [
  "மே 15 அன்று காலை 6:00 மணிக்கு சிறப்பு கங்காபிஷேகம் நடைபெறும்.",
  "ஆடி மாத பௌர்ணமி அன்று 1008 சங்காபிஷேகம் ஏற்பாடு செய்யப்பட்டுள்ளது.",
  "புதிய ஆன்லைன் டிக்கெட் முறை விரைவில் அறிமுகப்படுத்தப்படும்.",
];

function EventsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <PageHero
        eyebrow="Events · சேவைகள்"
        titleTamil="நிகழ்ச்சிகள் & சேவைகள்"
        titleEn="Daily Worship · Special Events"
        description="தினசரி பூஜை வேளைகள், சிறப்பு நிகழ்வுகள் மற்றும் வரவிருக்கும் விழா அறிவிப்புகளை இங்கே காணலாம்."
        image={pooja}
      />

      {/* Daily Pooja */}
      <section className="relative-z mx-auto max-w-7xl w-full px-5 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="ornament-divider mb-6">
          <span className="font-display italic text-xs sm:text-sm tracking-[0.3em]">DAILY POOJA · தினசரி பூஜை</span>
        </div>
        <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink">பூஜை வேளைகள்</h2>

        <div className="mt-10 sm:mt-14 relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brass to-transparent" />
          <ol className="space-y-6 sm:space-y-10">
            {dailyPooja.map((p, i) => (
              <li key={p.en} className={`relative grid sm:grid-cols-2 gap-4 sm:gap-10 ${i % 2 === 0 ? "" : "sm:[&>:first-child]:order-2"}`}>
                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:text-right sm:pr-10" : "sm:pl-10"}`}>
                  <div className="font-display italic text-brass-deep text-sm tracking-widest">{p.en}</div>
                  <div className="font-tamil text-2xl sm:text-3xl text-ink font-bold">{p.tamil}</div>
                  <p className="mt-1 font-tamil-sans text-ink/70 text-sm">{p.desc}</p>
                </div>
                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:pl-10" : "sm:text-right sm:pr-10"}`}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-vermillion text-parchment font-semibold shadow-brass">
                    <Clock size={16} /> {p.time}
                  </div>
                </div>
                <span className="absolute left-2 sm:left-1/2 top-2 -translate-x-1/2 h-4 w-4 rounded-full bg-gradient-sunset border-2 border-parchment shadow-brass" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Special Events */}
      <section className="relative-z bg-card/60 border-y border-brass/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <span className="tamil-chip">Special Events</span>
            <h2 className="mt-4 font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink">சிறப்பு நிகழ்வுகள்</h2>
            <p className="mt-4 font-tamil-sans text-ink/75 text-base sm:text-lg leading-relaxed">
              மாதாந்திர அபிஷேகம், ஹோமங்கள், சேவைகள் — ஆன்மீக அனுபவத்தை வளப்படுத்தும் சிறப்பு நிகழ்வுகள்.
            </p>
            <div className="mt-6 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-temple border border-brass/30">
              <img src={festival} alt="Festival" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
          <ul className="space-y-4">
            {specialEvents.map((e) => (
              <li key={e.en} className="group relative bg-parchment border border-brass/30 rounded-xl p-5 sm:p-6 hover:shadow-brass transition-all flex items-start gap-4">
                <div className="shrink-0 h-14 w-14 rounded-xl bg-gradient-sunset text-parchment font-tamil font-bold flex items-center justify-center text-center text-xs leading-tight px-1">
                  {e.date}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Sparkles size={14} className="text-vermillion" />
                    <span className="font-display italic text-xs tracking-widest text-brass-deep uppercase">{e.tag}</span>
                  </div>
                  <div className="font-tamil text-xl sm:text-2xl text-ink font-bold mt-1">{e.tamil}</div>
                  <div className="font-tamil-sans text-sm text-ink/70">{e.en}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Announcements */}
      <section className="relative-z mx-auto max-w-7xl w-full px-5 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="flex items-center gap-3 justify-center mb-6">
          <Bell className="text-vermillion animate-flicker" />
          <span className="font-display italic text-sm tracking-[0.3em] text-brass-deep">ANNOUNCEMENTS · அறிவிப்புகள்</span>
        </div>
        <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-10">
          விழா அறிவிப்புகள்
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {announcements.map((a, i) => (
            <div key={i} className="relative p-6 rounded-2xl bg-gradient-sanctum text-parchment overflow-hidden">
              <Calendar className="absolute -right-4 -bottom-4 opacity-20" size={120} />
              <div className="relative font-tamil text-base sm:text-lg leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
