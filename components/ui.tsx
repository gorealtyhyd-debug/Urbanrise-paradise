import type {CSSProperties, ReactNode} from 'react';
import list from '@/lib/images.json';

const IMAGES = list as unknown as Record<string, [number, number, number[]]>;

/** A picture that downloads only the size the screen needs. */
export function Pic({name, alt, sizes = '100vw', className = '', first = false, style}: {name: string; alt: string; sizes?: string; className?: string; first?: boolean; style?: CSSProperties}) {
  const [width, height, widths] = IMAGES[name];
  return (
    <picture className="contents">
      <source className="hidden" type="image/avif" srcSet={widths.map(w => `/images/${name}-${w}.avif ${w}w`).join(', ')} sizes={sizes} />
      <img src={`/images/${name}.webp`} alt={alt} width={width} height={height} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} decoding="async" className={className} style={style} />
    </picture>
  );
}

const TONE = {
  cream: 'bg-cream',
  sand: 'bg-cream-2',
  paper: 'bg-paper',
  forest: 'bg-forest text-cream',
  night: 'bg-night text-cream',
} as const;

export function Section({id, tone, className = '', children}: {id: string; tone: keyof typeof TONE; className?: string; children: ReactNode}) {
  return (
    <section id={id} className={`relative px-page py-section ${TONE[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({children, light = false, center = false, className = ''}: {children: ReactNode; light?: boolean; center?: boolean; className?: string}) {
  const line = 'h-px w-7 flex-none bg-current opacity-60 sm:w-12';
  return (
    <p className={`flex items-center gap-3 text-label leading-[1.5] font-normal tracking-[.14em] uppercase sm:gap-[18px] sm:tracking-[.22em] ${center ? 'justify-center' : ''} ${light ? 'text-sage' : 'text-maroon'} ${className}`}>
      <span className={line} />
      {children}
      {center && <span className={line} />}
    </p>
  );
}

/** Section heading. Put the part in italics inside <em>. */
export function H2({children, light = false, className = ''}: {children: ReactNode; light?: boolean; className?: string}) {
  return <h2 className={`display text-h2 [&_em]:font-light [&_em]:italic ${light ? '[&_em]:text-sage' : ''} ${className}`}>{children}</h2>;
}

/** Intro text under or beside a heading */
export function Lede({children, light = false, className = ''}: {children: ReactNode; light?: boolean; className?: string}) {
  return <p className={`max-w-[64ch] text-body md:max-w-[560px] ${light ? 'text-cream/86' : 'text-stone'} ${className}`}>{children}</p>;
}

/** Eyebrow and heading on the left, intro text or buttons on the right (one column below 901px) */
export function Head({eyebrow, title, side, light = false, className = 'mb-[clamp(34px,4vw,54px)] md:mb-[clamp(20px,3.4svh,44px)]'}: {eyebrow: string; title: ReactNode; side: ReactNode; light?: boolean; className?: string}) {
  return (
    <div className={`grid items-end gap-x-[70px] gap-y-4 md:grid-cols-2 md:gap-y-[22px] ${className}`}>
      <div>
        <Eyebrow light={light} className="mb-4 md:mb-3.5">{eyebrow}</Eyebrow>
        <H2 light={light}>{title}</H2>
      </div>
      {typeof side === 'string' ? <Lede light={light}>{side}</Lede> : side}
    </div>
  );
}

const BUTTON = {
  dark: 'bg-maroon text-cream hover:bg-maroon-2',
  solid: 'bg-cream text-ink hover:bg-sage',
  ghost: 'border border-white/55 text-white hover:bg-white/12',
} as const;
export const btn = (kind: keyof typeof BUTTON, size = 'h-[54px] px-8') =>
  `inline-flex items-center justify-center gap-3 rounded-full text-[13.5px] font-normal tracking-[.17em] whitespace-nowrap uppercase transition-all duration-350 ${size} ${BUTTON[kind]}`;

export const label = 'block text-label font-normal tracking-[.14em] uppercase';

export function Arrow({className = ''}: {className?: string}) {
  return (
    <svg viewBox="0 0 19 10" aria-hidden="true" className={`h-2.5 w-[18px] flex-none fill-none stroke-current ${className}`}>
      <path d="M0 5h18M13.5 .5 18 5l-4.5 4.5" />
    </svg>
  );
}

export const shade = 'absolute inset-0 bg-[linear-gradient(transparent_42%,rgb(31_24_11/.82))]';

/** Photo card with a caption. With a lightbox name it opens in the full-screen viewer with its neighbours in the same [data-gallery]. */
export function Tile({img, alt, title, note, tag, sizes, className = '', caption = 'p-[22px]', size = 'text-card', view = false}: {
  img: string; alt?: string; title: string; note?: string; tag?: string; sizes: string; className?: string; caption?: string; size?: string; view?: boolean;
}) {
  return (
    <button type="button" data-view={view ? img : undefined} data-alt={alt ?? title} className={`group relative block w-full overflow-hidden bg-forest-2 text-left text-white ${className}`}>
      <Pic name={img} alt={alt ?? title} sizes={sizes} className="absolute inset-0 size-full object-cover transition-transform duration-[1.3s] ease-soft group-hover:scale-106" />
      <span className={shade} />
      <span className={`absolute inset-x-0 bottom-0 z-1 ${caption}`}>
        {tag && <span className={`${label} mb-2 text-sage`}>{tag}</span>}
        <span className={`block font-serif leading-[1.15] font-light lining-nums ${size}`}>{title}</span>
        {note && <span className="mt-[5px] block text-small font-normal opacity-88">{note}</span>}
      </span>
    </button>
  );
}

/** Drawn rupee sign for the large numbers: the number font has none, and phones swap in a heavier one */
export function Rupee() {
  return (
    <svg viewBox="0 0 11 16" role="img" aria-label="₹" className="mr-[.08em] inline-block h-[.7em] fill-none stroke-current align-baseline">
      <path d="M.5.6h10M.5 4.5h10M.5.6h3.2c5.2 0 5.2 7.9 0 7.9H.8l6.7 7.2" strokeWidth="1.15" />
    </svg>
  );
}

/** The compare picture and the facts under it share one width */
export const villaWidth = 'mx-auto w-[min(calc(100%-2*var(--spacing-page)),1500px)] md:w-[min(calc(100%-2*var(--spacing-page)),1500px,calc((var(--vh)-160px)*1.7915))]';
