'use client';
import {useState, type CSSProperties} from 'react';
import {EMI, OFFER, PRICES, PRICE_NOTE} from '@/lib/site';
import {Eyebrow, H2, Pic, Rupee, btn, label} from './ui';

type Key = (typeof EMI)[number][0];

/** ₹ in crore or lakh, or in full below one lakh, Indian style */
const money = (n: number) => {
  const a = Math.abs(n);
  return a >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : a >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : `₹${Math.round(n).toLocaleString('en-IN')}`;
};

function work(v: Record<Key, number>) {
  const price = v.price * 1e7, loan = price - (price * v.down) / 100, m = v.rate / 1200, n = v.yrs * 12;
  const emi = (loan * m * (1 + m) ** n) / ((1 + m) ** n - 1), interest = emi * n - loan;
  return {
    price: `₹${v.price.toFixed(2).replace(/\.?0+$/, '')} Cr`,
    down: `${v.down}%`,
    rate: `${v.rate.toFixed(2).replace(/0$/, '')}%`,
    yrs: `${v.yrs} yrs`,
    emi: `₹${Math.round(emi).toLocaleString('en-IN')}`,
    loan: money(loan),
    interest: money(interest),
    total: money(price + interest),
  };
}

const tab = 'h-[42px] flex-1 rounded-full text-[12px] tracking-[.18em] text-white uppercase transition-all duration-300 aria-pressed:bg-cream aria-pressed:text-ink';

/** Launch price over the dusk photo, with an EMI calculator on the second tab */
export default function Pricing() {
  const [emiTab, setEmiTab] = useState(false);
  const [v, setV] = useState(() => Object.fromEntries(EMI.map(([k, , , , , start]) => [k, start])) as Record<Key, number>);
  const out = work(v);

  return (
    <section id="pricing" className="relative flex min-h-[clamp(560px,calc(100svh-84px),900px)] items-center px-page py-[clamp(28px,4.4svh,90px)] text-white">
      <Pic name="wide-evening" alt="Villas at dusk" className="absolute inset-0 size-full object-cover" />
      <span className="absolute inset-0 z-1 bg-[linear-gradient(90deg,rgb(20_16_10/.82),rgb(20_16_10/.35))]" />
      <div className="relative z-2 grid w-full items-center gap-[clamp(24px,5vw,80px)] min-[1001px]:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
        <div>
          <Eyebrow light>Pricing</Eyebrow>
          <H2 light className="mt-3.5 mb-4">Villas from <em>₹{OFFER.price}.</em></H2>
          <p className="max-w-[420px] text-white/85">4 BHK G+2 villas on 267 to 483 sq. yd plots, launching {OFFER.when}.</p>
          <p className="mt-3.5 max-w-[420px] text-[12px] text-white/85">{PRICE_NOTE}</p>
        </div>

        <div className="border border-white/25 bg-[rgb(251_248_241/.12)] px-[clamp(20px,2.6vw,34px)] py-[clamp(18px,3svh,34px)] backdrop-blur-[18px]">
          <div className="mb-[clamp(14px,2.4svh,28px)] flex rounded-full border border-white/35 p-1">
            <button type="button" aria-pressed={!emiTab} onClick={() => setEmiTab(false)} className={tab}>Price</button>
            <button type="button" aria-pressed={emiTab} onClick={() => setEmiTab(true)} className={tab}>EMI calculator</button>
          </div>

          <div hidden={emiTab}>
            <button type="button" data-form="Submit your EOI" className="group mb-[clamp(14px,2.2svh,20px)] block w-full border-b border-white/25 pb-[clamp(16px,2.6svh,24px)] text-left text-white">
              <span className={`${label} text-sage`}>{OFFER.lead}</span>
              <span className="mt-2.5 flex items-center gap-[18px]">
                <span className="num text-[44px] whitespace-nowrap sm:text-[clamp(48px,4.6vw,72px)]"><Rupee />{OFFER.price}</span>
                <span className="border-l border-white/30 pl-[18px] text-[14px] leading-[1.4] sm:text-[16px]">
                  <u className="decoration-white/45 underline-offset-4 transition-all duration-300 group-hover:decoration-white">{OFFER.action}</u>
                  <small className="block text-[14px] opacity-80">Launch: {OFFER.when}</small>
                </span>
              </span>
            </button>
            <div className="grid gap-3">
              {PRICES.map(([size, price]) => (
                <div key={size} className="flex flex-col items-start gap-1 border-b border-white/20 pb-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                  <span className="text-white/80">{size}</span>
                  <b className="num text-[clamp(24px,2.2vw,32px)] whitespace-nowrap">{price}</b>
                </div>
              ))}
            </div>
            <button type="button" data-form="Get the price sheet" className={`${btn('solid')} mt-[clamp(12px,2svh,18px)] w-full`}>Get price sheet</button>
          </div>

          <div hidden={!emiTab}>
            <div className="grid gap-[clamp(10px,1.8svh,22px)]">
              {EMI.map(([k, name, min, max, step]) => (
                <label key={k} className="block">
                  <span className="mb-[clamp(6px,1.2svh,12px)] flex items-baseline justify-between gap-2.5 text-[14px] text-white/80">
                    {name}<output className="num text-[20px] whitespace-nowrap">{out[k]}</output>
                  </span>
                  <input type="range" min={min} max={max} step={step} value={v[k]} aria-label={name} onChange={e => setV({...v, [k]: +e.target.value})}
                    className="range" style={{'--p': `${((v[k] - min) / (max - min)) * 100}%`} as CSSProperties} />
                </label>
              ))}
            </div>
            <div aria-live="polite" className="mt-[clamp(12px,2svh,24px)] flex items-baseline justify-between border-t border-white/25 pt-[clamp(10px,1.8svh,16px)]">
              <span className={`${label} text-sage`}>Monthly EMI</span>
              <b className="num text-[clamp(36px,3.4vw,52px)]">{out.emi}</b>
            </div>
            <p className="mt-2 text-[13px] text-white/75">Loan {out.loan} · interest {out.interest} · total {out.total}</p>
            <button type="button" data-form="Get an EMI plan" className={`${btn('solid')} mt-[clamp(12px,2svh,18px)] w-full`}>Get my EMI plan</button>
          </div>
        </div>
      </div>
    </section>
  );
}
