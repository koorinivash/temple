import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import donationImg from "@/assets/temple-donation.jpg";
import { Utensils, GraduationCap, Hammer, ShieldCheck, Smartphone, Copy, Check } from "lucide-react";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "ஆன்லைன் தான வசதி — Online Donation" },
      { name: "description", content: "UPI / QR மூலம் பாதுகாப்பான ஆன்லைன் தான வசதி. அன்னதானம், கல்வி, புதுப்பிப்பு." },
      { property: "og:title", content: "Online Donation · தானம்" },
      { property: "og:description", content: "Secure UPI / QR donation for Annadhanam, Education and Renovation." },
    ],
  }),
  component: DonatePage,
});

const categories = [
  {
    id: "annadhanam",
    icon: Utensils,
    tamil: "அன்னதானம்",
    en: "Food Donation",
    desc: "தினசரி பக்தர்களுக்கு உணவு வழங்க உதவுங்கள்.",
    suggested: [108, 501, 1116, 2501],
    color: "from-[oklch(0.50_0.20_28)] to-[oklch(0.72_0.14_70)]",
  },
  {
    id: "education",
    icon: GraduationCap,
    tamil: "கல்வி உதவி",
    en: "Education Support",
    desc: "வேத பாடசாலை மற்றும் ஏழை மாணவர்களுக்கு உதவி.",
    suggested: [251, 1001, 2501, 5001],
    color: "from-[oklch(0.55_0.13_60)] to-[oklch(0.78_0.13_75)]",
  },
  {
    id: "renovation",
    icon: Hammer,
    tamil: "கோவில் புதுப்பிப்பு",
    en: "Temple Renovation",
    desc: "ஆலய புதுப்பிப்பு மற்றும் கோபுர பணிகளுக்கு பங்களிப்பு.",
    suggested: [501, 1116, 5001, 11000],
    color: "from-[oklch(0.38_0.13_25)] to-[oklch(0.50_0.20_28)]",
  },
];

const UPI_ID = "srialayam@upi";

function DonatePage() {
  const [active, setActive] = useState(categories[0].id);
  const [amount, setAmount] = useState<number | "">(501);
  const [copied, setCopied] = useState(false);

  const current = categories.find((c) => c.id === active)!;

  const copyUpi = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <PageHero
        eyebrow="Donate · தானம்"
        titleTamil="ஆன்லைன் தான வசதி"
        titleEn="Online Donation · Secure UPI"
        description="உங்கள் பங்களிப்பு ஆலயத்தின் தினசரி சேவைகள், அன்னதானம், கல்வி உதவி மற்றும் கோவில் புதுப்பிப்பு பணிகளுக்கு பயன்படுகிறது."
        image={donationImg}
      />

      {/* Categories */}
      <section className="relative-z mx-auto max-w-7xl w-full px-5 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="ornament-divider mb-6">
          <span className="font-display italic text-xs sm:text-sm tracking-[0.3em]">CATEGORIES · தான வகைகள்</span>
        </div>
        <h2 className="text-center font-tamil text-3xl sm:text-4xl md:text-5xl font-bold text-ink">
          தான வகைகள்
        </h2>

        <div className="mt-10 grid md:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((c) => {
            const Icon = c.icon;
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => { setActive(c.id); setAmount(c.suggested[1]); }}
                className={`text-left relative overflow-hidden rounded-2xl border-2 p-6 sm:p-7 transition-all ${
                  isActive
                    ? "border-vermillion shadow-temple bg-card"
                    : "border-brass/30 bg-card hover:border-brass-deep hover:shadow-brass"
                }`}
              >
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${c.color} text-parchment flex items-center justify-center shadow-brass`}>
                  <Icon size={26} />
                </div>
                <div className="mt-4 font-tamil text-2xl text-ink font-bold leading-tight">{c.tamil}</div>
                <div className="font-display italic text-brass-deep text-sm">{c.en}</div>
                <p className="mt-3 font-tamil-sans text-sm text-ink/70">{c.desc}</p>
                {isActive && (
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-vermillion text-parchment text-[10px] font-semibold tracking-widest">
                    <Check size={12} /> SELECTED
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Donation Interface */}
      <section className="relative-z bg-gradient-sanctum text-parchment">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Form */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full border border-brass/50 text-brass text-xs tracking-[0.3em] uppercase font-display italic">
              {current.en}
            </span>
            <h2 className="mt-4 font-tamil text-3xl sm:text-4xl md:text-5xl font-bold">
              தொகையை தேர்ந்தெடுங்கள்
            </h2>
            <p className="mt-3 font-tamil-sans text-parchment/75">{current.tamil} · Amount in ₹</p>

            <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-3">
              {current.suggested.map((s) => (
                <button
                  key={s}
                  onClick={() => setAmount(s)}
                  className={`py-3 rounded-xl border-2 font-tamil-sans font-semibold text-base sm:text-lg transition-all ${
                    amount === s
                      ? "bg-vermillion border-vermillion text-parchment"
                      : "border-brass/40 text-parchment hover:border-brass"
                  }`}
                >
                  ₹{s.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            <label className="mt-6 block">
              <span className="font-display italic text-brass text-xs tracking-widest">CUSTOM AMOUNT · சொந்த தொகை</span>
              <div className="mt-2 flex items-stretch rounded-xl overflow-hidden border-2 border-brass/40 focus-within:border-brass">
                <span className="px-4 flex items-center bg-parchment/10 font-tamil-sans text-xl">₹</span>
                <input
                  type="number"
                  min={1}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value === "" ? "" : Math.max(1, Number(e.target.value)))}
                  className="flex-1 bg-transparent px-4 py-3 text-xl font-tamil-sans outline-none placeholder:text-parchment/40"
                  placeholder="தொகையை உள்ளிடவும்"
                />
              </div>
            </label>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              <button
                onClick={copyUpi}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-gradient-sunset text-parchment font-tamil font-semibold shadow-brass hover:shadow-temple transition-all"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? "நகலெடுக்கப்பட்டது" : `UPI: ${UPI_ID}`}
              </button>
              <button className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border-2 border-brass text-brass font-tamil font-semibold hover:bg-brass/10 transition-all">
                <Smartphone size={18} /> எந்த UPI செயலிலும் செலுத்துங்கள்
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-parchment/70">
              <ShieldCheck size={16} className="text-brass" />
              <span className="font-tamil-sans">பாதுகாப்பான பரிவர்த்தனை · 80G வரிவிலக்கு பெறப்படும்</span>
            </div>
          </div>

          {/* QR Card */}
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-sunset rounded-3xl blur-3xl opacity-30" />
            <div className="relative bg-parchment text-ink rounded-3xl p-6 sm:p-8 shadow-temple border-2 border-brass">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display italic text-brass-deep text-xs tracking-widest">SCAN & PAY · QR</div>
                  <div className="font-tamil text-xl font-bold mt-1">QR ஸ்கேன் செய்யுங்கள்</div>
                </div>
                <div className="font-tamil text-2xl font-bold text-vermillion">
                  ₹{typeof amount === "number" ? amount.toLocaleString("en-IN") : "0"}
                </div>
              </div>

              {/* Faux QR */}
              <div className="mt-6 mx-auto aspect-square max-w-xs rounded-2xl bg-ink p-4 grid grid-cols-12 grid-rows-12 gap-[3px]">
                {Array.from({ length: 144 }).map((_, i) => {
                  const corner =
                    (i < 36 && (i % 12) < 3) ||
                    (i < 36 && (i % 12) > 8) ||
                    (i > 107 && (i % 12) < 3);
                  const filled = corner || (i * 7) % 5 < 2;
                  return (
                    <div
                      key={i}
                      className={`rounded-[2px] ${filled ? "bg-parchment" : "bg-transparent"}`}
                    />
                  );
                })}
              </div>

              <div className="mt-5 text-center">
                <div className="font-tamil-sans text-sm text-ink/70">UPI ID</div>
                <div className="font-tamil-sans text-lg font-semibold text-ink">{UPI_ID}</div>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                {["GPay", "PhonePe", "Paytm", "BHIM"].map((a) => (
                  <div key={a} className="px-2 py-2 rounded-lg border border-brass/30 font-display italic text-xs text-brass-deep">
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
