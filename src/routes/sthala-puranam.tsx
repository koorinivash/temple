import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import manuscript from "@/assets/temple-manuscript.jpg";
import deepam from "@/assets/temple-deepam.jpg";
import kolam from "@/assets/kolam-ornament.png";
import { Flame, BookOpen, Crown } from "lucide-react";

export const Route = createFileRoute("/sthala-puranam")({
  head: () => ({
    meta: [
      { title: "ஸ்தல புராணம் — Sthala Puranam" },
      { name: "description", content: "ஆலயத்தின் ஆன்மீக முக்கியத்துவம், புராணக் கதைகள் மற்றும் தெய்வத்தின் சிறப்புகள்." },
      { property: "og:title", content: "ஸ்தல புராணம் — Sthala Puranam" },
      { property: "og:description", content: "The sacred lore, mythological stories, and divine significance of the temple." },
      { property: "og:image", content: manuscript },
    ],
  }),
  component: SthalaPuranam,
});

const stories = [
  {
    num: "I",
    title: "தோற்றக் கதை",
    en: "The Origin",
    body: "ஒரு காலத்தில் இந்த இடத்தில் அடர்ந்த காடு இருந்தது. ஒரு முனிவர் இங்கு தவம் செய்தபோது, தெய்வம் சுயம்புவாக தோன்றியதாக ஐதீகம்.",
  },
  {
    num: "II",
    title: "பசுவின் அற்புதம்",
    en: "The Sacred Cow",
    body: "ஒரு பசு தினமும் ஒரு குறிப்பிட்ட இடத்தில் தனது பாலை சொரியும் காட்சியை கண்ட இடைய சிறுவன், தோண்டிப் பார்த்தபோது சுயம்பு லிங்கம் வெளிப்பட்டது.",
  },
  {
    num: "III",
    title: "மன்னனின் கனவு",
    en: "The King's Vision",
    body: "சோழ மன்னருக்கு கனவில் தெய்வம் தோன்றி, இந்த தலத்தில் ஆலயம் கட்டுமாறு கட்டளையிட்டதாக வரலாறு கூறுகிறது.",
  },
];

const significance = [
  { icon: Flame, label: "ஆன்மீகம்", value: "சக்தி தலம்", desc: "பஞ்சபூத ஸ்தலங்களில் ஒன்று" },
  { icon: BookOpen, label: "இலக்கியம்", value: "தேவாரம்", desc: "நாயன்மார்களால் பாடப்பெற்றது" },
  { icon: Crown, label: "வைபவம்", value: "ராஜ ஆலயம்", desc: "மன்னர்களால் வழிபடப்பட்டது" },
];

function SthalaPuranam() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <PageHero
        sectionNumber="2.2"
        eyebrow="Chapter · அத்தியாயம் இரண்டு"
        titleTamil="ஸ்தல புராணம்"
        titleEn="Sthala Puranam"
        description="ஓலைச் சுவடிகளில் பதிக்கப்பட்ட, தலைமுறை தலைமுறையாக சொல்லப்பட்டு வரும் இந்த தலத்தின் தெய்வீக கதைகள் — காலத்தைக் கடந்த சத்தியங்கள்."
        image={manuscript}
      />

      {/* SIGNIFICANCE */}
      <section className="relative-z mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {significance.map((s) => (
            <div key={s.label} className="relative bg-gradient-sanctum text-parchment rounded-2xl p-6 sm:p-8 overflow-hidden group">
              <img src={kolam} alt="" aria-hidden className="absolute -right-10 -top-10 w-44 opacity-15 group-hover:rotate-90 transition-transform duration-1000" />
              <div className="font-display italic text-brass tracking-widest text-xs">{s.label.toUpperCase()}</div>
              <div className="mt-3 sm:mt-4 flex items-center gap-3">
                <s.icon className="text-brass animate-flicker" size={26} />
                <div className="font-tamil text-2xl sm:text-3xl font-bold">{s.value}</div>
              </div>
              <div className="mt-2 sm:mt-3 font-tamil-sans text-sm sm:text-base text-parchment/75">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* DEITY FEATURE */}
      <section className="relative-z mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative max-w-md mx-auto lg:max-w-none w-full">
            <div className="absolute -inset-6 bg-gradient-sunset rounded-full blur-3xl opacity-30" />
            <div className="relative aspect-square rounded-3xl overflow-hidden border-2 border-brass/40 shadow-temple">
              <img src={deepam} alt="மூலவர்" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-parchment border border-brass/40 rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-soft whitespace-nowrap">
              <span className="font-display italic text-brass-deep tracking-widest text-xs">MOOLAVAR</span>
              <span className="ml-2 sm:ml-3 font-tamil text-vermillion font-bold text-sm sm:text-base">மூலவர் சன்னதி</span>
            </div>
          </div>
          <div>
            <span className="tamil-chip">தெய்வத்தின் சிறப்பு</span>
            <h2 className="mt-4 sm:mt-5 font-tamil text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight">
              அருள் பொழியும்<br />
              <span className="text-vermillion">இறைவன்</span>
            </h2>
            <p className="mt-5 sm:mt-6 font-tamil-sans text-base sm:text-lg text-ink/80 leading-relaxed">
              இங்குள்ள மூலவர், பக்தர்களின் வேண்டுதல்களை நிறைவேற்றும் கருணை நிறைந்த தெய்வமாக போற்றப்படுகிறார்.
              இந்த தலத்தின் தெய்வத்திற்கு ஐந்து விசேஷ அபிஷேகங்கள் தினமும் நிகழ்த்தப்படுகின்றன.
            </p>
            <ul className="mt-6 sm:mt-8 space-y-3">
              {[
                "சுயம்பு மூர்த்தி — தாமாக தோன்றியவர்",
                "அஷ்ட புஜங்களுடன் வீற்றிருப்பவர்",
                "சங்கு, சக்கரம் ஏந்தியவர்",
                "திருமணப் பிரார்த்தனை நிறைவேற்றுபவர்",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 font-tamil-sans text-sm sm:text-base text-ink/80">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-vermillion shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PURANIC STORIES */}
      <section className="relative-z bg-gradient-parchment py-14 sm:py-20 lg:py-24 border-y border-brass/20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
          <div className="ornament-divider mb-6">
            <span className="font-display italic tracking-[0.3em] text-xs sm:text-sm">PURANIC TALES · புராணக் கதைகள்</span>
          </div>
          <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink">மூன்று புராணக் கதைகள்</h2>

          <div className="mt-10 sm:mt-16 space-y-6 sm:space-y-8">
            {stories.map((s) => (
              <article
                key={s.num}
                className="group relative bg-card border border-brass/30 rounded-2xl p-6 sm:p-8 lg:p-12 hover:shadow-brass transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 font-display italic text-[6rem] sm:text-[8rem] lg:text-[10rem] leading-none text-brass/10 select-none -mt-4 sm:-mt-6 mr-2">
                  {s.num}
                </div>
                <div className="relative grid md:grid-cols-12 gap-4 sm:gap-6 items-start">
                  <div className="md:col-span-3">
                    <div className="font-display italic text-brass-deep tracking-widest text-xs">TALE {s.num}</div>
                    <div className="mt-2 font-tamil text-2xl sm:text-3xl font-bold text-vermillion leading-tight">{s.title}</div>
                    <div className="font-display italic text-brass-deep mt-1 text-sm sm:text-base">{s.en}</div>
                  </div>
                  <div className="md:col-span-9 font-tamil-sans text-base sm:text-lg text-ink/80 leading-[1.85] sm:leading-[1.9]">
                    {s.body}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="relative-z mx-auto max-w-4xl px-5 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24 text-center">
        <div className="font-display italic text-brass text-5xl sm:text-6xl leading-none">"</div>
        <blockquote className="font-tamil text-xl sm:text-2xl md:text-3xl lg:text-4xl text-ink leading-relaxed">
          இறையருள் இல்லாத இடம் இல்லை, ஆனால் சில தலங்களில் அவ்வருள் கங்கையாய் பெருகி வழிகிறது.
        </blockquote>
        <div className="mt-5 sm:mt-6 font-display italic text-sm sm:text-base text-brass-deep">— பண்டைய சுவடி</div>
      </section>

      <SiteFooter />
    </div>
  );
}
