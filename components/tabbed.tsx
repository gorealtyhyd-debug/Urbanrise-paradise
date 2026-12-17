/* The two sections that use tabs: floor plans and amenities. */
import {AMENITIES, PLOTS} from '@/lib/site';
import Tabs from './Tabs';
import {Eyebrow, H2, Pic, Section, Tile} from './ui';

const FLOORS = ['Ground floor', 'First floor', 'Second floor'];
/** the picture shown in the enquiry form for each plot size */
const FORM_PIC: Record<string, string> = {267: 'villa-angle', 483: 'villa-front'};

export function FloorPlans() {
  return (
    <Section id="floor-plans" tone="sand" className="max-sm:pb-[34px]!">
      <Tabs
        names={PLOTS.map(s => `${s} sq. yd`)}
        headClass="mb-[30px] flex flex-wrap items-end justify-between gap-6 md:mb-[3svh]"
        head={<div><Eyebrow>Floor plans</Eyebrow><H2 className="mt-5">Three floors, <em>one calm home.</em></H2></div>}
      >
        {PLOTS.map(size => (
          // phones swipe from floor to floor, larger screens show all three
          <div key={size} className="-mx-page no-scrollbar flex snap-x snap-mandatory scroll-px-page gap-3 overflow-x-auto px-page pb-[26px] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:p-0 min-[801px]:gap-[clamp(14px,2vw,30px)]">
            {FLOORS.map((floor, i) => (
              <article key={floor} className="flex-[0_0_82%] snap-start bg-white p-2.5 pb-[18px] shadow-[0_30px_60px_-40px_rgb(40_30_18/.5)] transition-all duration-450 sm:hover:-translate-y-2.5 sm:hover:shadow-[0_50px_70px_-40px_rgb(40_30_18/.6)] md:p-3.5 md:pb-[22px]">
                <button type="button" data-form={`Unlock the ${size} sq. yd floor plans`} data-img={FORM_PIC[size]} className="group relative block w-full overflow-hidden bg-paper text-center text-ink md:h-[clamp(240px,calc(var(--vh)-324px),470px)]">
                  <Pic name={`floor-${size}-${i}`} alt={`Blurred floor plan, ${size} sq. yd`} sizes="(min-width:601px) 33vw, 82vw" className="size-full object-cover transition-transform duration-1000 group-hover:scale-104" />
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[rgb(251_248_241/.07)] p-3.5 transition-colors duration-300 group-hover:bg-transparent">
                    <span className="grid size-[54px] flex-none place-items-center rounded-full bg-maroon transition-transform duration-300 group-hover:scale-110 md:size-16">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-cream stroke-[1.5]"><rect x="5" y="11" width="14" height="9" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                    </span>
                    <span className="rounded-full bg-cream px-3.5 py-2 text-[13px] tracking-[.08em] whitespace-nowrap uppercase shadow-[0_6px_18px_rgb(0_0_0/.12)] sm:max-[800px]:px-2.5 sm:max-[800px]:py-[7px] sm:max-[800px]:text-[12.5px] sm:max-[800px]:tracking-[.02em] min-[801px]:tracking-[.05em] md:px-[18px] md:py-[9px] md:tracking-[.09em]">Click to unlock</span>
                  </span>
                </button>
                <div className="flex items-baseline justify-between gap-1 px-1.5 pt-[18px] sm:max-md:flex-col">
                  <h3 className="font-serif font-light text-[clamp(24px,1.8vw,30px)] leading-none sm:max-[800px]:text-[22px]">{floor}</h3>
                  <p className="text-small font-normal text-ink-soft">{size} sq. yd</p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </Tabs>
    </Section>
  );
}

export function Amenities() {
  return (
    <Section id="amenities" tone="forest">
      <Tabs
        names={AMENITIES.map(([t]) => t)}
        headClass="mb-[34px] text-center md:mb-[2.4svh]"
        head={<><Eyebrow light center>Amenities</Eyebrow><H2 light className="mt-5 mb-[30px] md:mt-3.5 md:mb-[2svh]">What are you <em>in the mood for?</em></H2></>}
      >
        {AMENITIES.map(([group, items]) => (
          <div key={group} data-gallery className="grid grid-cols-2 grid-rows-[240px_170px_170px] gap-2.5 sm:gap-3.5 sm:max-[800px]:grid-rows-[260px_180px_180px] min-[801px]:grid-cols-[minmax(0,1.6fr)_repeat(2,minmax(0,1fr))] min-[801px]:grid-rows-[repeat(2,clamp(190px,19vw,300px))] md:grid-rows-[repeat(2,clamp(140px,calc((var(--vh)-330px)/2),300px))]">
            {items.map(([img, title], i) => (
              <Tile key={img} view img={img} title={title} sizes={i > 1 ? '(min-width:801px) 28vw, 50vw' : '(min-width:801px) 50vw, 100vw'}
                className={['col-span-2 min-[801px]:col-span-1 min-[801px]:row-span-2', 'col-span-2', '', ''][i]}
                caption="p-3.5 sm:p-[22px]" size={i ? 'text-[22px] sm:text-card' : 'text-[clamp(30px,3vw,46px)]'} />
            ))}
          </div>
        ))}
      </Tabs>
    </Section>
  );
}
