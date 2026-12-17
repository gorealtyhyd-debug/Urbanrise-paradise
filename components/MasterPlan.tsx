'use client';
import {useState} from 'react';
import {PLACES, PLACE_GROUPS} from '@/lib/site';
import {Segment} from './Tabs';
import {Head, Pic, Section, btn} from './ui';

/** The plan with numbered places: pick one in the list or on the plan, or show one kind only. */
export default function MasterPlan() {
  const [at, setAt] = useState(PLACES[0][0]);
  const [group, setGroup] = useState(0);
  const shown = (g: string) => group === 0 || PLACE_GROUPS[group][0] === g;
  return (
    <Section id="plans" tone="cream">
      <Head eyebrow="Master plan" title={<>Find your <em>favourite corner.</em></>} side="Choose what you are in the mood for and see where it is on the plan." />
      <div className="grid items-start gap-[clamp(26px,4vw,70px)] md:grid-cols-[auto_minmax(300px,1fr)]">
        <div className="relative max-w-[800px] md:w-[min(800px,52vw,calc((var(--vh)-276px)*1.256))] md:max-w-none">
          <Pic name="masterplan" alt="Master plan of Paradise on Earth, villas in Kothur, with nine numbered lifestyle zones" sizes="(min-width:901px) 52vw, 100vw" className="h-auto w-full" />
          {PLACES.map(([n, x, y, name, g]) => {
            const on = n === at;
            return (
              <button key={n} type="button" hidden={!shown(g)} aria-label={name} aria-pressed={on} onClick={() => setAt(n)} onPointerEnter={() => setAt(n)} style={{left: `${x}%`, top: `${y}%`}}
                className={`absolute -m-[15px] grid size-[30px] place-items-center rounded-full ${on ? 'z-3' : 'z-1'}`}>
                <span className={`rounded-full transition-all duration-250 ${on ? 'size-[22px] bg-sage shadow-[0_0_0_5px_#fff,0_0_0_14px_rgb(255_212_160/.35)]' : 'size-3 bg-white shadow-[0_0_0_4px_rgb(122_85_48/.75)]'}`} />
                <span className={`pointer-events-none absolute bottom-[34px] bg-cream px-3.5 py-[7px] text-[15px] whitespace-nowrap text-ink shadow-[0_8px_20px_rgb(0_0_0/.25)] transition-opacity duration-200 ${x < 15 ? 'left-0' : x > 84 ? 'right-0' : 'left-1/2 -translate-x-1/2'} ${on ? '' : 'opacity-0'}`}>{name}</span>
              </button>
            );
          })}
        </div>
        <div>
          <Segment items={PLACE_GROUPS.map(([, t]) => t)} at={group} onPick={setGroup} className="mb-[22px]" />
          <div className="columns-2 gap-x-[26px]">
            {PLACES.map(([n, , , name, g]) => (
              <button key={n} type="button" hidden={!shown(g)} aria-pressed={n === at} onClick={() => setAt(n)} onPointerEnter={() => setAt(n)}
                className={`flex min-h-12 w-full break-inside-avoid items-baseline gap-2 border-b border-line py-3 text-left text-[16px] leading-[1.3] transition-all duration-250 sm:min-h-0 sm:gap-4 sm:py-[11px] sm:leading-[1.6] ${n === at ? 'bg-[rgb(255_212_160/.22)] pl-2 sm:pl-3.5' : ''}`}>
                <span className="num w-[22px] flex-none text-[14px] opacity-75">{String(n).padStart(2, '0')}</span>
                {name}
              </button>
            ))}
          </div>
          <button type="button" data-view="masterplan" data-zoom data-alt="Complete master plan of Paradise on Earth" className={`${btn('dark')} mt-[calc(var(--text-body)*1.6)] md:mt-[18px]`}>View full plan</button>
        </div>
      </div>
    </Section>
  );
}
