interface PageHeroProps {
  eyebrow: string;
  titleTamil: string;
  titleEn: string;
  description: string;
  image: string;
  sectionNumber?: string;
}

export function PageHero({ eyebrow, titleTamil, titleEn, description, image }: PageHeroProps) {
  return (
    <section className="relative-z overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 pt-12 lg:pt-24 pb-16 lg:pb-20 grid lg:grid-cols-12 gap-8 lg:gap-10 items-end">
        <div className="lg:col-span-7 relative">
          <div className="relative">
            <span className="tamil-chip">{eyebrow}</span>
            <h1 className="mt-5 font-tamil text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-ink leading-[1.1] break-words">
              {titleTamil}
            </h1>
            <div className="mt-2 font-display italic text-lg sm:text-xl lg:text-2xl text-brass-deep">{titleEn}</div>
            <div className="mt-6 lg:mt-8 flex items-start gap-4 max-w-xl">
              <div className="w-1 self-stretch bg-gradient-brass rounded-full" />
              <p className="font-tamil-sans text-base lg:text-lg text-ink/75 leading-relaxed">{description}</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 bg-gradient-sunset rounded-2xl blur-2xl opacity-25" />
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-temple border border-brass/30">
            <img src={image} alt={titleEn} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
