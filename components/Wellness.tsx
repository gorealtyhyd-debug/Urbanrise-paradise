'use client';
import {useState} from 'react';
import {HABITS} from '@/lib/site';
import {Head, Pic, Section, label, shade} from './ui';

/** Photo panels: the chosen one opens wide and shows its note. Mouse over or tap to choose. */
export default function Wellness() {
  const [at, setAt] = useState(0);
  return (
    <Section id="wellness" tone="cream">
      <Head eyebrow="Longevity living" title={<>Five small habits, <em>one long life.</em></>} side="Good routines are easier when everything is close to home." className="mb-[38px]" />
      <div className="flex h-[600px] flex-col gap-2 sm:h-[680px] sm:gap-2.5 md:h-[clamp(300px,calc(var(--vh)-320px),600px)] md:flex-row">
        {HABITS.map(([img, alt, tag, title, note], i) => {
          const on = i === at;
          return (
            <button key={img} type="button" aria-pressed={on} onClick={() => setAt(i)} onPointerEnter={e => { if (e.pointerType === 'mouse') setAt(i); }}
              className={`group relative block w-full overflow-hidden bg-forest-2 text-left text-white transition-[flex] duration-800 ease-open md:w-auto ${on ? 'flex-[4.2]' : 'flex-1'}`}>
              <Pic name={img} alt={alt} sizes="(min-width:901px) 60vw, 100vw" className="absolute inset-0 size-full object-cover transition-transform duration-[1.3s] ease-soft group-hover:scale-106" />
              <span className={shade} />
              <span className={`absolute inset-x-0 bottom-0 z-1 px-[18px] py-3.5 ${on ? 'sm:p-6' : 'sm:px-3 sm:py-5'}`}>
                <span className={`${label} mb-2 text-sage`}>{tag}</span>
                <span className="block font-serif text-[23px] font-light lining-nums leading-[1.15] text-balance md:text-[clamp(17px,1.55vw,29px)]">{title}</span>
                <span className={`block max-w-[380px] overflow-hidden text-small font-normal transition-opacity duration-400 ${on ? 'mt-2 h-auto opacity-90 delay-350' : 'h-0 opacity-0'}`}>{note}</span>
              </span>
            </button>
          );
        })}
      </div>
    </Section>
  );
}
