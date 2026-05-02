import kolam from "@/assets/kolam-ornament.png";

export function SiteFooter() {
  return (
    <footer className="relative-z mt-20 sm:mt-32 bg-gradient-sanctum text-parchment overflow-hidden">
      <img
        src={kolam}
        alt=""
        aria-hidden
        className="absolute -right-32 -bottom-32 w-[20rem] sm:w-[28rem] opacity-15 animate-spin-slow"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 relative">
        <div>
          <div className="font-tamil text-xl sm:text-2xl font-bold text-brass">ஸ்ரீ முருகன் ஆலயம்</div>
          <p className="mt-3 sm:mt-4 text-parchment/70 font-tamil-sans text-sm leading-relaxed">
            பாரம்பரியமும் பக்தியும் இணைந்த முருகன் ஆலய புனித தலம். அனைத்து பக்தர்களுக்கும் வரவேற்கிறோம்.
          </p>
        </div>
        <div>
          <div className="font-display italic text-brass tracking-widest text-xs">DARSHAN HOURS</div>
          <div className="mt-3 font-tamil text-parchment/85 space-y-1 text-sm">
            <div>காலை · 6:00 — 12:00</div>
            <div>மாலை · 4:00 — 9:00</div>
          </div>
        </div>
        <div className="sm:col-span-2 md:col-span-1">
          <div className="font-display italic text-brass tracking-widest text-xs">CONTACT</div>
          <div className="mt-3 font-tamil-sans text-parchment/85 text-sm space-y-1">
            <div>தமிழ்நாடு, இந்தியா</div>
            <div>info@srialayam.org</div>
          </div>
        </div>
      </div>
      <div className="border-t border-brass/20 py-4 sm:py-5 px-4 text-center font-tamil-sans text-xs text-parchment/50 relative">
        © {new Date().getFullYear()} ஸ்ரீ முருகன் ஆலயம் · அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை
      </div>
    </footer>
  );
}
