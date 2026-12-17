'use client';
import {useEffect, useState} from 'react';
import {btn} from './ui';

/** Floating button: appears once the page has scrolled past the hero, leaves when the footer comes into view. */
export default function BookButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const end = document.getElementById('footer');
    const check = () => setOn(scrollY > 700 && (!end || end.getBoundingClientRect().top > innerHeight));
    check();
    addEventListener('scroll', check, {passive: true});
    return () => removeEventListener('scroll', check);
  }, []);
  return (
    <button type="button" data-form="Book a site visit" inert={!on} className={`${btn('dark', 'h-12 px-[22px] sm:h-[54px] sm:px-8')} fixed right-3.5 bottom-3.5 z-40 shadow-[0_14px_34px_-8px_rgb(60_42_24/.6)] transition-transform! duration-400! sm:right-5 sm:bottom-5 ${on ? '' : 'translate-y-[100px]'}`}>
      Book a site visit
    </button>
  );
}
