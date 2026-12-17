'use client';
import {useRef} from 'react';
import {GALLERY} from '@/lib/site';
import {round} from './Clubhouse';
import {Arrow, Eyebrow, H2, Pic, Section} from './ui';

/** A row of framed photos: swipe, or step with the arrows. Each opens in the full-screen viewer. */
export default function Gallery() {
  const row = useRef<HTMLDivElement>(null);
  const go = (d: number) => { const r = row.current!; r.scrollBy({left: d * ((r.firstElementChild as HTMLElement).offsetWidth + 16), behavior: 'smooth'}); };
  return (
    <Section id="gallery" tone="sand" className="pr-0!">
      <div className="mb-[clamp(34px,4vw,54px)] grid items-end gap-4 pr-page md:mb-[clamp(20px,3.4svh,44px)] md:grid-cols-2 md:gap-x-[70px] md:gap-y-[22px]">
        <div>
          <Eyebrow className="mb-4 md:mb-3.5">Gallery</Eyebrow>
          <H2>A walk past <em>the pictures.</em></H2>
        </div>
        <div className="flex gap-2.5 min-[701px]:justify-end">
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className={round}><Arrow className="rotate-180" /></button>
          <button type="button" aria-label="Next" onClick={() => go(1)} className={round}><Arrow /></button>
        </div>
      </div>
      <div ref={row} data-gallery tabIndex={0} role="region" aria-label="Photos" className="no-scrollbar flex snap-x snap-mandatory items-center gap-[34px] overflow-x-auto pt-2.5 pb-[50px] md:pb-[30px]">
        {GALLERY.map(([img, alt, caption, short]) => (
          <button key={img} type="button" data-view={img} data-alt={alt} className="group block flex-none snap-start text-left text-ink">
            <Pic name={img} alt={alt} sizes="(min-width:701px) 800px, 82vw"
              className={`w-auto max-w-[82vw] border-[14px] border-white object-cover shadow-[0_26px_50px_-22px_rgb(40_30_18/.5)] transition-transform duration-[1.3s] ease-soft group-hover:-translate-y-2 max-[700px]:h-[300px] ${short ? 'h-[340px] md:h-[min(340px,calc(var(--vh)-320px))]' : 'h-[440px] md:h-[min(440px,calc(var(--vh)-320px))]'}`} />
            <span className="block pt-5 font-serif text-[23px] leading-none font-light italic">{caption}</span>
          </button>
        ))}
      </div>
    </Section>
  );
}
