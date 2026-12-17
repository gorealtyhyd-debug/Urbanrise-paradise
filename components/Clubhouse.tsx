'use client';
import {useRef} from 'react';
import {CLUB} from '@/lib/site';
import {PauseIcon} from './PauseIcon';
import {Arrow, Eyebrow, H2, Pic, Section, label, shade} from './ui';
import {useAutoplay} from './useAutoplay';

export const round = 'grid size-12 place-items-center rounded-full border border-current transition-all duration-300 hover:bg-sage hover:text-ink sm:size-[54px]';

/** Cards that slide by themselves in an endless row. */
export default function Clubhouse() {
  const raf = useRef(0), goal = useRef<number | null>(null);

  const slide = (dir: 1 | -1) => {
    const row = ref.current!;
    const cards = row.children as HTMLCollectionOf<HTMLElement>;
    const step = cards[1].offsetLeft - cards[0].offsetLeft, set = step * CLUB.length;
    if (goal.current !== null) { cancelAnimationFrame(raf.current); row.scrollLeft = goal.current; }
    // the row holds two sets of cards: hop back one set unseen, then slide on
    if (dir > 0 && row.scrollLeft >= set - 2) row.scrollLeft -= set;
    if (dir < 0 && row.scrollLeft < step - 2) row.scrollLeft += set;
    const from = row.scrollLeft, to = Math.round(from / step + dir) * step, start = performance.now();
    const time = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 900;
    goal.current = to;
    const move = (t: number) => {
      const p = Math.min(Math.max((t - start) / time, 0), 1);
      row.scrollLeft = from + (to - from) * (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
      if (p < 1) raf.current = requestAnimationFrame(move); else goal.current = null;
    };
    raf.current = requestAnimationFrame(move);
  };
  const {ref, paused, toggle} = useAutoplay<HTMLDivElement>(3500, () => slide(1));

  return (
    <Section id="clubhouse" tone="sand" className="pr-0!">
      <div className="mb-[clamp(34px,4vw,54px)] flex flex-wrap items-end justify-between gap-4 pr-page md:mb-[clamp(20px,3.4svh,44px)] md:grid md:grid-cols-2 md:gap-x-[70px] md:gap-y-[22px]">
        <div>
          <Eyebrow className="mb-4 md:mb-3.5">Two clubhouses</Eyebrow>
          <H2>A day in <em>good company.</em></H2>
        </div>
        <div className="flex gap-2.5 md:justify-end">
          <button type="button" aria-label="Previous" onClick={() => slide(-1)} className={round}><Arrow className="rotate-180" /></button>
          <button type="button" aria-label="Next" onClick={() => slide(1)} className={round}><Arrow /></button>
          <button type="button" aria-label={paused ? 'Resume sliding' : 'Pause sliding'} onClick={toggle} className={`${round} motion-reduce:hidden`}><PauseIcon paused={paused} /></button>
        </div>
      </div>
      <div ref={ref} tabIndex={0} role="region" aria-label="A day at the clubhouses" onPointerDown={() => { cancelAnimationFrame(raf.current); goal.current = null; }} className="relative no-scrollbar flex gap-4 overflow-x-auto">
        {[...CLUB, ...CLUB].map(([img, alt, time, title, note], i) => (
          <article key={i} aria-hidden={i >= CLUB.length || undefined} className="group relative h-[430px] w-[min(78vw,400px)] flex-none overflow-hidden bg-forest-2 text-white sm:h-[clamp(440px,42vw,580px)] md:h-[clamp(320px,calc(var(--vh)-290px),570px)]">
            <Pic name={img} alt={i < CLUB.length ? alt : ''} sizes="400px" className="absolute inset-0 size-full object-cover transition-transform duration-[1.3s] ease-soft group-hover:scale-106" />
            <span className={shade} />
            <div className="absolute inset-x-0 bottom-0 z-1 p-[22px]">
              <p className={`${label} mb-2 text-sage`}>{time}</p>
              <h3 className="font-serif text-card font-light lining-nums">{title}</h3>
              <p className="mt-[5px] text-small font-normal opacity-88">{note}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
