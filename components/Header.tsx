'use client';
import {useEffect, useState} from 'react';
import {LINKS} from '@/lib/site';
import {btn} from './ui';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState('');

  // underline the section being read
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setAt(e.target.id); }), {rootMargin: '-45% 0px -50% 0px'});
    document.querySelectorAll('main > section').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  // smooth scrolling rests while the menu is open
  useEffect(() => { document.documentElement.classList.toggle('menu-open', open); }, [open]);

  return (
    <header className="sticky top-0 z-50 flex h-header items-center gap-[26px] bg-cream px-page shadow-[0_1px_0_var(--color-line)] max-[560px]:gap-2.5">
      <a href="#top" onClick={() => setOpen(false)} className="mr-auto flex items-center gap-3.5">
        <span>
          <b className="block font-serif text-[22px] leading-none font-normal tracking-[.18em] sm:text-[25px]">PARADISE</b>
          <small className="text-[12.5px] font-normal whitespace-nowrap text-ink-soft sm:text-[13.5px]">Luxury villas by Urbanrise</small>
        </span>
      </a>
      <nav aria-label="Main" className={`max-nav:fixed max-nav:inset-x-0 max-nav:top-header max-nav:bottom-0 max-nav:flex max-nav:flex-col max-nav:overflow-auto max-nav:bg-cream max-nav:px-page max-nav:py-5 max-nav:transition-all max-nav:duration-350 nav:flex nav:gap-[clamp(14px,1.6vw,28px)] ${open ? '' : 'max-nav:invisible max-nav:translate-x-full'}`}>
        {LINKS.map(([t, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={at === id || undefined}
            className={`border-b whitespace-nowrap transition-all duration-250 hover:border-maroon hover:text-maroon max-nav:py-3 max-nav:font-serif max-nav:text-[clamp(26px,4.5svh,32px)] max-nav:leading-[1.2] nav:py-2 nav:text-[13px] nav:tracking-[.09em] nav:uppercase ${at === id ? 'border-maroon text-maroon' : 'max-nav:border-line nav:border-transparent'}`}>
            {t}
          </a>
        ))}
      </nav>
      <button type="button" data-form="Book a site visit" className={`${btn('dark', 'h-[46px] px-6')} max-[560px]:hidden!`}>Enquire now</button>
      <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)} className="block size-11 nav:hidden">
        {[0, 1, 2].map(i => <span key={i} className="mx-2 my-1.5 block h-[1.5px] bg-ink" />)}
      </button>
    </header>
  );
}
