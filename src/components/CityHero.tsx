import React from 'react';
import { MapPin } from 'lucide-react';

type CityHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  slug: string;
  cityName: string;
  children?: React.ReactNode;
};

/**
 * Full-bleed local hero for the per-city landing pages. The city photo
 * (public/images/locations/{slug}.jpg) sits behind the page header, with a
 * navy gradient overlay so the white heading and intro stay legible.
 */
const CityHero: React.FC<CityHeroProps> = ({ eyebrow, title, intro, slug, cityName, children }) => {
  return (
    <section className="relative overflow-hidden bg-brand-navy">
      <img
        src={`/images/locations/${slug}.jpg`}
        alt={`A view of ${cityName}`}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/85 to-brand-navy/45" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14 md:pt-24 md:pb-20 min-h-[420px] md:min-h-[520px] flex flex-col justify-end">
        <div className={children ? 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-end' : 'max-w-3xl'}>
          <div className="text-white">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-yellow mb-3">
              <MapPin className="h-3.5 w-3.5" />
              {eyebrow}
            </p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-5">
              {title}
            </h1>
            <p className="text-lg text-white/85 leading-relaxed max-w-2xl">
              {intro}
            </p>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
};

export default CityHero;
