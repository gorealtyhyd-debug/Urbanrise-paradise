'use client';
import {Children, useState, type ReactNode} from 'react';

/** Pill-shaped switch used for tabs and filters. Phones: fills the width so nothing hides off the edge. */
export function Segment({items, at, onPick, className = ''}: {items: readonly string[]; at: number; onPick: (i: number) => void; className?: string}) {
  return (
    <div className={`flex w-full flex-nowrap gap-0.5 rounded-full border border-line bg-paper p-[5px] text-ink sm:inline-flex sm:w-auto sm:flex-wrap sm:gap-1 ${className}`}>
      {items.map((t, i) => (
        <button key={t} type="button" aria-pressed={i === at} onClick={() => onPick(i)}
          className={`min-h-11 flex-auto rounded-full px-1.5 text-[13px] whitespace-nowrap transition-all duration-300 sm:min-h-[42px] sm:flex-none sm:px-[22px] sm:tracking-[.09em] sm:uppercase ${i === at ? 'bg-maroon text-cream' : ''}`}>
          {t}
        </button>
      ))}
    </div>
  );
}

/** Tabs: one child per name. Every panel stays in the HTML so search engines can read it. */
export default function Tabs({names, head, headClass, children}: {names: readonly string[]; head: ReactNode; headClass: string; children: ReactNode}) {
  const [at, setAt] = useState(0);
  return (
    <>
      <div className={headClass}>
        {head}
        <Segment items={names} at={at} onPick={setAt} />
      </div>
      {Children.toArray(children).map((panel, i) => <div key={i} hidden={i !== at}>{panel}</div>)}
    </>
  );
}
