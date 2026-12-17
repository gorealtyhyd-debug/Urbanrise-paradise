'use client';
import {useRef, useState} from 'react';
import {Pic, villaWidth} from './ui';

const STOPS = [['Lane', 100], ['Both', 50], ['Villa', 0]] as const;

/** Drag to compare the lane with a closer view of one villa. */
export default function Compare() {
  const [x, setX] = useState(50);
  const raf = useRef(0);
  const glide = (to: number) => {
    cancelAnimationFrame(raf.current);
    const start = performance.now(), from = x;
    const step = (t: number) => {
      const p = Math.min(Math.max((t - start) / 900, 0), 1);
      setX(from + (to - from) * (1 - (1 - p) ** 3));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  return (
    <div className={`${villaWidth} relative aspect-[2200/1228] overflow-hidden max-sm:w-full max-sm:aspect-[16/11]`}>
      <Pic name="wide-evening" alt="Villas along a tree-lined lane at sunset" sizes="(min-width:1700px) 1500px, 92vw" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{clipPath: `inset(0 0 0 ${x}%)`}}>
        <Pic name="villa-angle" alt="A closer view of one G+2 villa" sizes="(min-width:1700px) 1500px, 92vw" className="absolute inset-0 size-full object-cover object-[50%_40%]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-2 w-0.5 bg-white" style={{left: `${x}%`}}>
        <span className="absolute top-1/2 left-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-cream text-[16px] leading-none font-normal tracking-[2px] text-maroon shadow-[0_10px_30px_rgb(0_0_0/.3)] sm:size-[62px] sm:text-[22px]">‹ ›</span>
      </div>
      <input type="range" min={0} max={100} value={x} aria-label="Compare the lane view with a closer villa view" onChange={e => { cancelAnimationFrame(raf.current); setX(+e.target.value); }} className="absolute inset-0 z-3 size-full cursor-ew-resize touch-pan-y opacity-0" />
      <div className="absolute bottom-2.5 left-1/2 z-4 flex w-[min(210px,70%)] -translate-x-1/2 gap-0.5 rounded-full border border-line bg-paper p-[5px] text-ink sm:bottom-6 sm:w-auto sm:gap-1">
        {STOPS.map(([t, to]) => (
          <button key={t} type="button" onClick={() => glide(to)} className="min-h-8 flex-auto rounded-full px-2 text-[10.5px] whitespace-nowrap sm:min-h-[42px] sm:flex-none sm:px-[22px] sm:text-[13px] sm:tracking-[.09em] sm:uppercase">{t}</button>
        ))}
      </div>
    </div>
  );
}
