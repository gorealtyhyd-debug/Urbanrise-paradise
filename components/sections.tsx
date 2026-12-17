/* Sections that are plain HTML. The interactive ones have their own files next to this one. */
import {DEVELOPER, DISCLAIMER, FAQ, GENERATIONS, LINKS, MAP_SRC, NEARBY, OFFER, PARTNER, SITE} from '@/lib/site';
import CountUp from './CountUp';
import HeroSlides from './HeroSlides';
import {Eyebrow, H2, Head, Lede, Pic, Rupee, Section, btn, label, villaWidth} from './ui';

const heroBtn = 'h-[54px] px-2.5 tracking-[.11em] max-[380px]:text-[12.5px] max-[380px]:tracking-[.06em] max-[700px]:w-full sm:px-8 sm:tracking-[.17em]';

export function Hero() {
  const facts = [['17 Acres', 'Total land parcel'], [140, 'G+2 villas'], [2, 'Clubhouses'], [9, 'Lifestyle zones']] as const;
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-84px)] bg-hero text-white md:min-h-[max(560px,calc(100svh-84px))]">
      <HeroSlides />
      <div className="relative flex w-full flex-col justify-center px-page pt-7 pb-6 sm:pt-[clamp(34px,5vh,64px)] sm:pb-10 md:py-[3svh]">
        <Eyebrow light className="text-[12px]! tracking-[.04em]! whitespace-nowrap max-[380px]:[&>span]:hidden sm:text-label! sm:tracking-[.22em]!">
          Urbanrise · Paradise on Earth · Kothur
        </Eyebrow>
        <h1 className="display mt-3.5 mb-3 text-[clamp(38px,11vw,50px)] leading-[1.04] sm:mt-[26px] sm:mb-[22px] sm:text-[min(clamp(40px,6.9vw,122px),max(40px,13svh))] sm:leading-[1.02] md:mt-[2.2svh] md:mb-[1.8svh] md:text-[clamp(42px,min(6.9vw,8.4svh),116px)]">
          Luxury villas in Kothur,
          <br />
          <em className="italic">off NH 44.</em>
        </h1>
        <p className="max-w-[600px] text-[15px] text-white/90 sm:text-body md:max-w-[62ch]">
          Paradise on Earth by Urbanrise: <b className="font-normal text-white">140 luxury G+2 4 BHK villas across 17 acres</b> in Kothur, off NH 44 south of Hyderabad airport, with two clubhouses, nine lifestyle zones and wellness built into everyday life.
        </p>

        <div className="mt-4 mb-3 flex max-w-[780px] flex-nowrap *:min-w-0 *:flex-[1_1_0] *:px-3.5 *:py-3 sm:mt-[30px] sm:mb-[26px] sm:flex-wrap sm:*:flex-[1_1_240px] sm:*:px-7 sm:*:py-5 md:mt-[2.4svh] md:mb-[2svh] md:*:py-[1.8svh]">
          <div className="bg-cream text-ink">
            <p className={label}>Plot sizes</p>
            <p className="num mt-2 text-[28px] sm:text-[clamp(36px,3.8vw,56px)] sm:whitespace-nowrap">
              267–483<small className="mt-1 block text-[.5em] tracking-[.04em] sm:mt-0 sm:ml-[.2em] sm:inline">sq. yds</small>
            </p>
          </div>
          {/* launch price: the words are in lib/site.ts */}
          <button type="button" data-form="Submit your EOI" className="group block bg-maroon/72 text-left text-[13.5px] text-white backdrop-blur-[14px] transition-colors duration-300 hover:bg-maroon/92 sm:text-[17px]">
            <span className={`${label} text-sage`}>{OFFER.lead}</span>
            <span className="mt-2 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-4">
              <span className="num text-[36px] sm:text-[clamp(36px,3.8vw,56px)] sm:whitespace-nowrap"><Rupee />{OFFER.price}</span>
              <span className="text-[14px] leading-[1.35] sm:border-l sm:border-white/30 sm:pl-4 sm:text-[16px]">
                <u className="decoration-white/45 underline-offset-4 transition-colors group-hover:decoration-white">{OFFER.action}</u>
                <span className="block sm:whitespace-nowrap">{OFFER.when}</span>
              </span>
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3.5">
          <button type="button" data-form="Book a site visit" className={`${btn('solid', heroBtn)} col-span-2`}>Enquire now</button>
          <a href="#pricing" className={btn('ghost', heroBtn)}>Price &amp; EMI</a>
          <a href="#plans" className={btn('ghost', heroBtn)}>Master plan</a>
        </div>

        <div className="mt-3.5 flex flex-wrap items-end justify-between gap-[30px] sm:mt-[38px] sm:border-t sm:border-white/28 sm:pt-6 md:mt-[2.6svh] md:pt-[2svh]">
          <dl className="hidden flex-wrap gap-x-[clamp(28px,4vw,64px)] gap-y-[18px] sm:flex">
            {facts.map(([n, t]) => (
              <div key={t} className="flex flex-col-reverse justify-end">
                <dt className={`${label} mt-2.5 opacity-80`}>{t}</dt>
                <dd className="num text-[clamp(34px,3.4vw,52px)] md:text-[clamp(28px,min(3.4vw,5svh),52px)]">{typeof n === 'number' && n > 2 ? <CountUp to={n} /> : n}</dd>
              </div>
            ))}
          </dl>
        </div>

        <button type="button" data-form="Register your interest" data-img="villa-angle" className="absolute top-[clamp(34px,8vh,90px)] right-page hidden w-[276px] bg-cream p-2.5 pb-[18px] text-left text-ink transition-transform duration-400 hover:-translate-y-1.5 lg:block">
          <Pic name="villa-angle" alt="" sizes="256px" className="mb-3.5 h-[150px] w-full object-cover" />
          <b className="mb-1 block font-serif text-[22px] leading-[1.15] font-normal">Register your interest</b>
          <span className="text-small font-normal text-ink-soft">Hear first about the January launch</span>
        </button>
      </div>
    </section>
  );
}

export function Overview() {
  const shot = 'absolute overflow-hidden shadow-[0_26px_50px_-28px_rgb(40_30_18/.55)]';
  const facts = [[8, 'villas to each acre, roughly'], [9, 'lifestyle zones on the plan'], [2, 'clubhouses, 32,000 sq. ft. in all']] as const;
  return (
    <Section id="overview" tone="paper" className="grid items-center gap-[clamp(34px,6vw,100px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="relative h-[clamp(480px,52vw,760px)] md:h-[clamp(360px,calc(var(--vh)-14svh),720px)]">
        <div className={`${shot} top-0 left-0 h-[78%] w-[66%]`}><Pic name="villa-angle" alt="Paradise on Earth villa at sunset" sizes="(min-width:901px) 35vw, 66vw" className="size-full object-cover" /></div>
        <div className={`${shot} top-[12%] right-0 h-[34%] w-[42%] border-8 border-paper`}><Pic name="garden-flowers" alt="Lavender" sizes="(min-width:901px) 22vw, 42vw" className="size-full object-cover" /></div>
        <div className={`${shot} right-[12%] bottom-0 h-[38%] w-[48%] border-8 border-paper`}><Pic name="detail-dusk" alt="Lit upper floor at sunset" sizes="(min-width:901px) 25vw, 48vw" className="size-full object-cover" /></div>
      </div>
      <div>
        <Eyebrow>The address</Eyebrow>
        <H2 className="my-[22px]">Luxury villas off NH 44, <em>near Hyderabad airport.</em></H2>
        <Lede>Timber-and-glass villas along tree-lined lanes, with a central park, courts and two clubhouses a short walk away.</Lede>
        <ul className="my-[30px] md:my-[2.4svh]">
          {facts.map(([n, t]) => (
            <li key={t} className="grid grid-cols-[72px_1fr] items-baseline border-t border-line py-3.5 md:py-[1.3svh]">
              <span className="num text-[34px] text-maroon">{n}</span>{t}
            </li>
          ))}
        </ul>
        <button type="button" data-form="Book a site visit" className={btn('dark')}>Book a visit</button>
      </div>
    </Section>
  );
}

export function Numbers() {
  const items: [string, string, number, string][] = [
    ['villa-dusk', 'Villas along the lane at sunset', 140, 'G+2 villas'],
    ['canopy', 'Tall trees', 17, 'Green acres'],
    ['lake-stream', 'Water and stones', 9, 'Lifestyle zones'],
    ['pickleball', 'Pickleball', 3, 'Pickleball courts'],
  ];
  return (
    <section id="numbers" className="grid grid-cols-2 min-[801px]:grid-cols-4">
      {items.map(([img, alt, n, t]) => (
        <div key={t} className="group relative h-[230px] overflow-hidden bg-forest-2 text-white min-[801px]:h-[clamp(340px,34vw,500px)] md:h-[clamp(240px,min(34vw,46svh),500px)]">
          <Pic name={img} alt={alt} sizes="(min-width:801px) 25vw, 50vw" className="absolute inset-0 size-full object-cover transition-transform duration-[1.3s] ease-soft group-hover:scale-106" />
          <span className="absolute inset-0 bg-[linear-gradient(rgb(31_24_11/.2),rgb(31_24_11/.8))]" />
          <div className="absolute inset-x-0 bottom-0 z-1 p-[30px]">
            <p className="num text-[clamp(60px,7.4vw,124px)]">{n > 3 ? <CountUp to={n} /> : n}</p>
            <p className={`${label} mt-2.5`}>{t}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function VillaFacts() {
  const facts = [['4 BHK', 'G+2 villas'], ['267–483', 'Sq. yd plots'], ['3,800–5,500', 'Sq. ft. built-up'], ['May 2029', 'Planned handover']];
  return (
    <dl className={`${villaWidth} @container grid grid-cols-2 border-b border-white/16 max-sm:mx-page max-sm:w-auto sm:grid-cols-4`}>
      {facts.map(([n, t]) => (
        <div key={t} className="flex flex-col-reverse justify-end px-1.5 py-5 text-center sm:max-[800px]:py-[26px] min-[801px]:px-2 min-[801px]:py-[34px] md:py-[2.6svh]">
          <dt className={`${label} mt-2 tracking-[.06em]! text-sage sm:mt-3 min-[801px]:tracking-[.14em]!`}>{t}</dt>
          <dd className="num text-[min(32px,7.8cqw)] whitespace-nowrap sm:max-[800px]:text-[min(25px,3.3cqw)] min-[801px]:text-[clamp(20px,3.3cqw,56px)]">{n}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Sports() {
  return (
    <Section id="sports" tone="sand" className="text-center">
      <Eyebrow center>For every generation</Eyebrow>
      <H2 className="mt-5">Something for <em>everyone.</em></H2>
      <div className="mt-[54px] grid grid-cols-2 gap-[clamp(18px,3vw,46px)] min-[801px]:grid-cols-4 md:mt-[4svh]">
        {GENERATIONS.map(([img, alt, who, list]) => (
          <div key={who} className="group">
            <div className="mb-[26px] aspect-square overflow-hidden rounded-full md:mx-auto md:mb-[2.4svh] md:w-[min(100%,30svh)]">
              <Pic name={img} alt={alt} sizes="(min-width:801px) 22vw, 45vw" className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-107" />
            </div>
            <h3 className="mb-3.5 font-serif font-light text-[clamp(27px,2.4vw,37px)] leading-[1.1]">{who}</h3>
            <ul>
              {list.map(t => <li key={t} className="border-t border-line py-[9px] text-[16.5px] md:py-[.9svh] md:text-[15.5px]">{t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Location() {
  return (
    <section id="location" className="relative isolate grid min-h-[840px] items-center gap-[50px] px-page py-[60px] text-white md:min-h-[min(840px,var(--vh))] md:grid-cols-[minmax(0,1fr)_minmax(0,480px)]">
      <Pic name="garden-path" alt="Trees along the villa lane" className="absolute inset-0 -z-2 size-full object-cover object-[30%_40%]" />
      <span className="absolute inset-0 -z-1 bg-[linear-gradient(90deg,rgb(34_26_10/.93),rgb(34_26_10/.66))]" />
      <div>
        <Eyebrow light>Location</Eyebrow>
        <H2 light className="mt-5 mb-[34px] md:mt-3.5 md:mb-[2.4svh]">Room to breathe, <em>roads to the city.</em></H2>
        <ul>
          {NEARBY.map(([place, far]) => (
            <li key={place} className="flex items-baseline justify-between gap-4 border-t border-white/28 font-serif font-light py-[13px] text-[clamp(28px,3vw,46px)] leading-[1.15] md:py-[1.2svh] md:text-[clamp(24px,min(3vw,4.6svh),46px)]">
              {place}<span className="text-right font-sans text-[15px] font-light opacity-80">{far}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-[480px] bg-cream p-3.5 md:h-[min(480px,calc(var(--vh)-140px))]">
        <iframe title="Map: Kothur, Ranga Reddy district, Telangana" src={MAP_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="block size-full min-h-[380px] border-0" />
      </div>
    </section>
  );
}

export function Developer() {
  return (
    <Section id="developer" tone="cream">
      <Head eyebrow="The developer" title={<>Built by <em>Urbanrise.</em></>} side="Paradise on Earth is by Urbanrise, South India's largest developer, with homes across Chennai, Hyderabad and Bengaluru." />
      <div className="grid grid-cols-1 gap-x-[22px] gap-y-[34px] min-[561px]:grid-cols-2 md:grid-cols-4 md:gap-x-[clamp(20px,3vw,48px)] md:gap-y-0">
        {DEVELOPER.map(([n, before, after, title, note]) => (
          <div key={title} className="border-t border-ink pt-[26px]">
            <p className="num mb-4 text-[clamp(44px,4.4vw,70px)] whitespace-nowrap text-maroon">
              {before && <Rupee />}<CountUp to={n} />{after === '+' ? after : after && <small className="ml-1 text-[.42em] tracking-[.04em]">{after}</small>}
            </p>
            <p className={label}>{title}</p>
            <p className="mt-2 text-[15.5px] text-ink-soft">{note}</p>
          </div>
        ))}
      </div>
      <div className="mt-[clamp(40px,5vw,70px)] flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-line pt-7">
        <p className="font-serif text-[clamp(22px,2vw,30px)] leading-[1.25] font-light">Institutional capital partner: <em>{PARTNER}.</em></p>
        <button type="button" data-form="Book a site visit" className={btn('dark')}>Book a site visit</button>
      </div>
    </Section>
  );
}

export function Faq() {
  // the same questions in the format search engines read
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}})),
  };
  return (
    <Section id="faq" tone="cream" className="text-center">
      <Eyebrow center>Questions</Eyebrow>
      <H2 className="mt-5 mb-[18px] md:mt-3 md:mb-2.5">Villas in Kothur: <em>your questions.</em></H2>
      <Lede className="mx-auto">Short, plain answers about Paradise on Earth.</Lede>
      <div className="mx-auto mt-[clamp(40px,5vw,64px)] max-w-[900px] border-t border-line text-left md:mt-[3svh] md:grid md:max-w-[1240px] md:grid-cols-2 md:items-start md:gap-x-[clamp(30px,5vw,80px)]">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center gap-[18px] py-[22px] font-serif text-[clamp(21px,1.8vw,27px)] leading-[1.25] font-normal md:py-[2svh] md:text-[clamp(19px,1.5vw,24px)] [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">{q}</span>
              <span aria-hidden="true" className="flex-none font-sans text-[30px] leading-none font-light text-maroon transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[70ch] pb-[26px] text-ink-soft">
              {a}
              {q === 'What is the price?' && <button type="button" data-form="Get price details" className="ml-1.5 font-normal underline underline-offset-4">Get price details</button>}
            </p>
          </details>
        ))}
      </div>
      <div className="mt-11 md:mt-[3.4svh]">
        <button type="button" data-form="Ask us a question" className={btn('dark')}>Ask a question</button>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data)}} />
    </Section>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="leaf-shadow relative overflow-hidden bg-cream-2 px-page pt-[52px] pb-[26px] text-center sm:pt-[70px]">
      <div className="relative">
        <span role="img" aria-label="urbanrise Paradise on Earth" className="inline-flex flex-col items-center font-serif text-[clamp(26px,2.3vw,34px)] leading-none">
          <small className="mb-[.5em] font-sans text-[.5em] leading-none font-light tracking-[.06em]">urbanrise</small>
          <b className="mr-[-.16em] font-normal tracking-[.16em] whitespace-nowrap">PARADISE ON EARTH</b>
        </span>
        <p className="mt-3.5 mb-[30px] font-serif text-[26px] leading-[1.2] font-light italic">Luxury villas in Kothur, off NH 44.</p>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 sm:grid-cols-4 sm:gap-x-[30px] sm:gap-y-1 md:flex md:flex-wrap md:justify-center md:gap-x-[30px] md:gap-y-1">
          {LINKS.map(([t, id]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center justify-center py-[5px] hover:underline hover:underline-offset-5">{t}</a>
          ))}
        </nav>
        <div className="mt-[26px] flex flex-col justify-between gap-3 border-t border-line pt-[22px] text-left text-small leading-[1.6] font-normal opacity-75 sm:mt-11 md:flex-row md:flex-wrap">
          <p className="max-w-[105ch] text-ink md:flex-[1_1_560px]">{DISCLAIMER}</p>
          <span>RERA No: {SITE.rera}</span>
        </div>
      </div>
    </footer>
  );
}
