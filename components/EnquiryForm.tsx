'use client';
import {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import {BUDGETS, ENQUIRY, OFFER, UNITS} from '@/lib/site';
import {Arrow, Pic, btn} from './ui';

const FIELD = 'h-11 w-full rounded-none border-0 border-b bg-transparent px-0 font-sans text-[17px] leading-[1.4] font-light tracking-normal text-ink normal-case transition placeholder:text-[#8b837a] focus:border-maroon focus:shadow-[0_1px_0_var(--color-maroon)] focus:outline-none';
const PLAIN = 'border-[rgb(31_26_23/.2)]';

const CHECK: Record<string, (v: string) => string> = {
  name: v => (v.length > 1 ? '' : 'Enter your name'),
  phone: v => (/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, '')) ? '' : 'Enter a 10-digit mobile number'),
  email: v => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the mail address'),
};

function Field({label, error, wide, children}: {label: string; error?: string; wide?: boolean; children: ReactNode}) {
  return (
    <label className={`grid content-start text-[12.5px] tracking-[.18em] text-muted uppercase ${wide ? 'col-span-full' : ''}`}>
      {label}
      {children}
      {error && <span className="text-[14px] tracking-normal text-alert normal-case">{error}</span>}
    </label>
  );
}

/** The enquiry pop-up (photo and form). Opens from any element with data-form="Heading"; data-img="picture" changes the photo. */
export default function EnquiryForm() {
  const box = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState('Let us call you back');
  const [photo, setPhoto] = useState('evening-terrace');
  const [round, setRound] = useState(0);          // a fresh form each time it opens
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'' | 'sending' | 'sent' | 'failed'>('');

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-form]');
      if (!el) return;
      e.preventDefault();
      setTitle(el.dataset.form!);
      setPhoto(el.dataset.img ?? 'evening-terrace');
      setRound(r => r + 1);
      setErrors({});
      setState('');
      box.current!.showModal();
      box.current!.scrollTop = 0;
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  // on computers, the cursor waits in the first box
  useEffect(() => {
    if (round && matchMedia('(hover: hover)').matches) box.current!.querySelector<HTMLInputElement>('input')?.focus({preventScroll: true});
  }, [round]);

  const words = title.split(' '), cut = Math.max(1, words.length - 2);
  const plot = title.match(/267|483/)?.[0];

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found: Record<string, string> = {};
    for (const key in CHECK) { const m = CHECK[key](data[key].trim()); if (m) found[key] = m; }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();

    if (ENQUIRY.whatsapp) {
      const text = [`Enquiry: ${title}`, `Name: ${data.name}`, `Number: ${data.phone}`, data.email && `Mail: ${data.email}`, data.unit && `Unit type: ${data.unit}`, data.budget && `Budget: ${data.budget}`, data.message && `Message: ${data.message}`].filter(Boolean).join('\n');
      window.open(`https://wa.me/${ENQUIRY.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    } else if (ENQUIRY.endpoint) {
      setState('sending');
      const ok = await fetch(ENQUIRY.endpoint, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify({topic: title, ...data})}).then(r => r.ok, () => false);
      if (!ok) return setState('failed');
    }
    setState('sent');
  }
  const thanks = ENQUIRY.whatsapp ? 'WhatsApp has opened with your details. Press send there to reach us.' : ENQUIRY.endpoint ? 'We have your details and will call you soon.' : 'This is a preview, so your details were not sent anywhere.';
  const border = (key: string) => (errors[key] ? 'border-alert' : PLAIN);

  return (
    <dialog ref={box} aria-labelledby="enquiry-title" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      className="m-auto max-h-[96dvh] w-fit max-w-[min(94vw,920px)] overflow-auto overflow-x-hidden bg-transparent p-0 [scrollbar-width:thin] open:animate-rise">
      <div className="relative grid w-[min(94vw,920px)] bg-cream text-left text-ink min-[701px]:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]">
        <button type="button" aria-label="Close" onClick={() => box.current!.close()} className="absolute top-5 right-5 z-2 grid size-11 place-items-center rounded-full border border-[rgb(31_26_23/.2)] bg-white transition-all duration-250 hover:bg-sage">
          <svg viewBox="0 0 12 12" aria-hidden="true" className="w-[11px] stroke-ink stroke-[1.5]"><path d="M.5.5l11 11M11.5.5l-11 11" /></svg>
        </button>

        <div className="hidden flex-col justify-between gap-5 bg-sage px-[38px] pt-[38px] min-[701px]:flex">
          <Pic key={photo} name={photo} alt="" sizes="330px" className="order-1 h-0 min-h-0 w-full flex-1 rounded-t-[300px] object-cover" />
          <span className="text-center font-serif text-[25px] leading-[1.15] font-light text-balance">Launching {OFFER.when}</span>
        </div>

        <div className="p-[clamp(26px,4vw,46px)]">
          <p className="text-label leading-[1.5] font-normal tracking-[.24em] text-maroon uppercase">Enquiry</p>
          <h2 id="enquiry-title" className="mt-3 mr-10 mb-[18px] font-serif font-light lining-nums text-[clamp(32px,3.6vw,42px)] leading-[1.05]">{words.slice(0, cut).join(' ')} <em className="italic">{words.slice(cut).join(' ')}.</em></h2>
          {state === 'sent' ? (
            <div role="status" className="py-3.5">
              <p className="mb-2 font-serif text-[42px] leading-[1.1] font-light">Thank you</p>
              <p className="text-[17px]">{thanks}</p>
            </div>
          ) : (
            <form key={round} noValidate onSubmit={submit} className="grid grid-cols-1 gap-[15px] min-[461px]:grid-cols-2 min-[461px]:gap-x-[22px] min-[461px]:gap-y-[17px]">
              <Field label="Name" error={errors.name} wide><input name="name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} className={`${FIELD} ${border('name')}`} /></Field>
              <Field label="Number" error={errors.phone}><input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 00000 00000" aria-invalid={!!errors.phone} className={`${FIELD} ${border('phone')}`} /></Field>
              <Field label="Mail" error={errors.email}><input name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} className={`${FIELD} ${border('email')}`} /></Field>
              <Field label="Unit type">
                <select name="unit" defaultValue={UNITS.find(u => plot && u.includes(plot)) ?? ''} className={`${FIELD} ${PLAIN} select-arrow max-[460px]:text-[16px]`}>
                  <option value="">Select a size</option>
                  {UNITS.map(u => <option key={u}>{u}</option>)}
                </select>
              </Field>
              <Field label="Budget range">
                <select name="budget" defaultValue="" className={`${FIELD} ${PLAIN} select-arrow max-[460px]:text-[16px]`}>
                  <option value="">Select a range</option>
                  {BUDGETS.map(b => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Message" wide><textarea name="message" rows={1} placeholder="Anything you'd like us to know" className={`${FIELD} ${PLAIN} block h-[46px] resize-y py-2.5`} /></Field>
              <button disabled={state === 'sending'} className={`${btn('dark', 'h-[58px] px-8')} col-span-full mt-1.5 w-full max-[460px]:tracking-[.16em] disabled:opacity-60`}>{state === 'sending' ? 'Sending' : 'Submit enquiry'} <Arrow className="ml-1" /></button>
              {state === 'failed' && <p role="alert" className="col-span-full text-center text-small font-normal text-alert">That did not go through. Check your connection and try again.</p>}
              <p className="col-span-full mx-auto max-w-[46ch] text-center text-[14px] leading-normal text-muted">By submitting, you agree to be contacted by an authorised channel partner about Urbanrise Paradise on Earth.</p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
