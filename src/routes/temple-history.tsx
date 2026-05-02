import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import gopuram from "@/assets/temple-gopuram.jpg";
import carvings from "@/assets/temple-carvings.jpg";
import deepam from "@/assets/temple-deepam.jpg";
import { Calendar, Star, Sparkles, Play } from "lucide-react";

export const Route = createFileRoute("/temple-history")({
  head: () => ({
    meta: [
      { title: "கோவில் வரலாறு — Temple History" },
      { name: "description", content: "ஆலயத்தின் வரலாறு, சிறப்புகள் மற்றும் காலந்தோறும் நிகழ்ந்த முக்கிய நிகழ்வுகள்." },
      { property: "og:title", content: "கோவில் வரலாறு — Temple History" },
      { property: "og:description", content: "The chronicled history, milestones, and legacy of the temple." },
      { property: "og:image", content: gopuram },
    ],
  }),
  component: TempleHistory,
});

const timeline = [
  { year: "கி.பி. 850", title: "ஸ்தாபனம்", desc: "சோழ மன்னரால் இந்த ஆலயம் முதன்முதலாக கட்டப்பட்டது.", era: "Chola Era" },
  { year: "கி.பி. 1010", title: "விரிவாக்கம்", desc: "ராஜராஜ சோழன் காலத்தில் கோபுரம் மற்றும் மண்டபங்கள் கூட்டப்பட்டன.", era: "Expansion" },
  { year: "கி.பி. 1350", title: "புதுப்பித்தல்", desc: "விஜயநகர பேரரசின் காலத்தில் சிற்ப வேலைகள் மறு உருவாக்கம்.", era: "Renaissance" },
  { year: "கி.பி. 1672", title: "திருப்பணி", desc: "நாயக்க மன்னர்கள் பல சன்னதிகளை சேர்த்தனர்.", era: "Restoration" },
  { year: "கி.பி. 1985", title: "மகா கும்பாபிஷேகம்", desc: "முழுமையான திருப்பணிக்குப் பின் மகா கும்பாபிஷேகம் நடைபெற்றது.", era: "Modern Era" },
  { year: "கி.பி. 2018", title: "பாரம்பரிய அங்கீகாரம்", desc: "யுனெஸ்கோ பாரம்பரிய தலமாக பரிசீலிக்கப்பட்டது.", era: "Heritage" },
];

const highlights = [
  { icon: Star, title: "1100+ ஆண்டுகள்", desc: "தொடர்ச்சியான வழிபாடு" },
  { icon: Sparkles, title: "108 சன்னதிகள்", desc: "பல்வேறு தெய்வங்களுக்கு" },
  { icon: Calendar, title: "12 பெரு விழாக்கள்", desc: "ஆண்டுதோறும் கொண்டாடப்படும்" },
];

function TempleHistory() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <PageHero
        sectionNumber="2.1"
        eyebrow="Chapter · அத்தியாயம் ஒன்று"
        titleTamil="கோவில் வரலாறு"
        titleEn="Temple History"
        description="ஆயிரம் ஆண்டுகளுக்கும் மேலாக நிலைத்து நிற்கும் இந்த புனித ஆலயத்தின் கதை — கல்வெட்டுகள் வழியே சொல்லப்பட்ட, பக்தர்களால் வாழவைக்கப்பட்ட வரலாறு."
        image={gopuram}
      />

      {/* HIGHLIGHTS STRIP */}
      <section className="relative-z mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {highlights.map((h) => (
            <div key={h.title} className="group bg-card border border-brass/30 rounded-2xl p-5 sm:p-7 hover:shadow-brass transition-all">
              <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-gradient-sunset flex items-center justify-center text-parchment shadow-soft">
                <h.icon size={22} />
              </div>
              <div className="mt-4 sm:mt-5 font-tamil text-2xl sm:text-3xl font-bold text-vermillion">{h.title}</div>
              <div className="mt-1 font-tamil-sans text-sm sm:text-base text-ink/70">{h.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN STORY */}
      <section className="relative-z mx-auto max-w-5xl px-5 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="ornament-divider mb-6 sm:mb-8">
          <span className="font-display italic tracking-[0.3em] text-xs sm:text-sm">THE CHRONICLE</span>
        </div>
        <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-8 sm:mb-12">ஆலயத்தின் சிறப்புகள்</h2>
        <article className="font-tamil-sans text-base sm:text-lg text-ink/80 leading-[1.85] sm:leading-[1.9] space-y-5 sm:space-y-6">
          <p className="drop-cap">
            இந்த புனித ஆலயம் சோழப் பேரரசின் உச்ச காலத்தில், கி.பி. 9-ஆம் நூற்றாண்டில் முதன்முதலாக கட்டப்பட்டது. அன்றைய காலத்தின்
            கட்டிடக் கலைஞர்கள், சிற்பிகள், மற்றும் கல்வெட்டாசிரியர்கள் இணைந்து உருவாக்கிய இது, தென் இந்திய பாரம்பரிய கட்டிடக் கலையின்
            ஓர் அரிய எடுத்துக்காட்டாக விளங்குகிறது.
          </p>
          <p>
            நூற்றாண்டுகள் கடந்தும், பாண்டியர், விஜயநகர, நாயக்கர் என ஒவ்வொரு அரசு வம்சத்தினரும் இந்த ஆலயத்திற்கு புதிய சன்னதிகள், மண்டபங்கள்,
            மற்றும் கோபுரங்களை வழங்கி அதன் சிறப்பை மேலும் உயர்த்தினர். இங்குள்ள கல்வெட்டுகள் தமிழகத்தின் பண்டைய வரலாற்றை வெளிப்படுத்தும்
            மிக முக்கியமான ஆவணங்களாக கருதப்படுகின்றன.
          </p>
          <p>
            இன்று, இந்த ஆலயம் ஆயிரக்கணக்கான பக்தர்களின் சக்தி மையமாகவும், கலை ஆர்வலர்களின் ஆராய்ச்சித் தலமாகவும், தலைமுறைகளை
            இணைக்கும் ஆன்மீக பாலமாகவும் விளங்குகிறது.
          </p>
        </article>
      </section>

      {/* TIMELINE */}
      <section className="relative-z bg-gradient-parchment py-14 sm:py-20 lg:py-24 border-y border-brass/20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
          <div className="ornament-divider mb-6">
            <span className="font-display italic tracking-[0.3em] text-xs sm:text-sm">TIMELINE · காலவரிசை</span>
          </div>
          <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink">முக்கிய நிகழ்வுகள்</h2>

          <div className="mt-10 sm:mt-16 relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brass to-transparent hidden md:block" />
            <div className="space-y-8 sm:space-y-12">
              {timeline.map((t, i) => (
                <div key={t.year} className={`md:grid md:grid-cols-2 md:gap-8 lg:gap-12 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`${i % 2 === 0 ? "md:text-right" : ""}`}>
                    <div className="font-display italic text-brass-deep tracking-widest text-xs">{t.era}</div>
                    <div className="font-tamil text-2xl sm:text-3xl font-bold text-vermillion mt-1">{t.year}</div>
                  </div>
                  <div className="relative mt-3 md:mt-0">
                    <div className="hidden md:block absolute -left-[2.4rem] lg:-left-[3.4rem] top-3 h-4 w-4 rounded-full bg-gradient-sunset shadow-brass border-2 border-parchment" />
                    <div className="bg-card border border-brass/30 rounded-xl p-5 sm:p-6 shadow-soft">
                      <div className="font-tamil text-lg sm:text-xl font-bold text-ink">{t.title}</div>
                      <div className="mt-2 font-tamil-sans text-sm sm:text-base text-ink/75">{t.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="relative-z mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="ornament-divider mb-6">
          <span className="font-display italic tracking-[0.3em] text-xs sm:text-sm">GALLERY · புகைப்படங்கள்</span>
        </div>
        <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-8 sm:mb-12">புகைப்படங்கள் & வீடியோக்கள்</h2>

        <div className="grid md:grid-cols-12 gap-4 sm:gap-5">
          <div className="md:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden border border-brass/30 group cursor-pointer">
            <img src={gopuram} alt="கோபுரம்" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-14 w-14 sm:h-20 sm:w-20 rounded-full bg-parchment/95 flex items-center justify-center text-vermillion shadow-temple group-hover:scale-110 transition-transform">
                <Play size={24} className="sm:hidden" fill="currentColor" />
                <Play size={32} className="hidden sm:block" fill="currentColor" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
              <div className="font-display italic text-brass text-xs tracking-widest">FEATURED VIDEO</div>
              <div className="font-tamil text-parchment text-lg sm:text-2xl font-bold">ஆலய காட்சிப் பயணம்</div>
            </div>
          </div>
          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-4 sm:gap-5">
            <div className="relative aspect-square md:aspect-auto rounded-2xl overflow-hidden border border-brass/30 group">
              <img src={carvings} alt="சிற்பங்கள்" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 font-tamil text-parchment text-sm sm:text-base font-semibold drop-shadow-lg">பண்டைய சிற்பங்கள்</div>
            </div>
            <div className="relative aspect-square md:aspect-auto rounded-2xl overflow-hidden border border-brass/30 group">
              <img src={deepam} alt="தீபாராதனை" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 font-tamil text-parchment text-sm sm:text-base font-semibold drop-shadow-lg">தீபாராதனை நேரம்</div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
