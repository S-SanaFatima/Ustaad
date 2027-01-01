import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

/*
 * "By year group" on /maths-tutor-sharjah: a school-years planner. Each course is a bar over the
 * years it is taught in, and picking a bar shows its details. All five courses are in the HTML.
 * The bars and the drawing animate when the section scrolls into view and when a course is picked.
 */

export type Stage = { key: string; mark: string; label: string; title: string; boards: string; points: string[]; links: { href: string; text: string }[] };

const YEARS = ['Year 7', 'Year 8', 'Year 9', 'Year 10', 'Year 11', 'Year 12', 'Year 13'];
/* First year column (1 = Year 7), number of years, row. US Grades 9 to 12 are Years 10 to 13. */
const SPAN: Record<string, [number, number, number]> = { y7: [1, 3, 1], y10: [4, 2, 1], al: [6, 2, 1], ib: [6, 2, 2], us: [4, 4, 3] };

const GOLD = '#f0c96a', SKY = '#8fb8f5', PALE = 'rgba(255,255,255,.55)';
const GOLD_BTN = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const num = { fontSize: 13, fontWeight: 700, fill: '#fff' };
const line = { pathLength: 1, className: 'shy-a shy-draw', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const FIGURES: Record<string, ReactNode> = {
  /* 3/4 = 6/8 */
  y7: (
    <>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * 35} y="26" width="35" height="26" fill={i < 3 ? GOLD : 'none'} stroke="#fff" strokeWidth="1.6" />)}
      {[...Array(8)].map((_, i) => <rect key={i} x={20 + i * 17.5} y="70" width="17.5" height="26" fill={i < 6 ? SKY : 'none'} stroke="#fff" strokeWidth="1.6" />)}
      <path d="M125 16 V106" stroke="#fff" strokeWidth="1.6" strokeDasharray="4 4" />
      <g className="shy-a shy-fade"><text x="168" y="44" {...num}>3/4</text><text x="168" y="88" {...num}>6/8</text></g>
    </>
  ),
  /* Area of a triangle without a right angle */
  y10: (
    <>
      <path d="M24 92 L170 92 L120 20 Z" stroke={GOLD} strokeWidth="2.6" {...line} />
      <path d="M54 92 A30 30 0 0 0 48.2 74.3" stroke={SKY} strokeWidth="2.2" {...line} />
      <g className="shy-a shy-fade">
        <text x="58" y="85" {...num}>C</text><text x="92" y="109" {...num}>a</text><text x="58" y="52" {...num}>b</text>
        <text x="142" y="22" fontSize="13" fontWeight="700" fill={SKY}>½ab sin C</text>
      </g>
    </>
  ),
  /* Area under a curve */
  al: (
    <>
      <path d="M26 12 V98 H204" stroke={PALE} strokeWidth="1.6" />
      <path className="shy-a shy-fade" d="M70 98 V43 C95 22 112 30 130 46 V98 Z" fill={SKY} opacity=".38" />
      <path d="M34 90 C55 40 92 4 130 46 S180 74 198 26" stroke={GOLD} strokeWidth="2.6" {...line} />
      <g className="shy-a shy-fade"><text x="76" y="82" {...num}>∫ f(x) dx</text></g>
    </>
  ),
  /* A model fitted to data */
  ib: (
    <>
      <path d="M26 12 V98 H204" stroke={PALE} strokeWidth="1.6" />
      <g className="shy-a shy-fade" fill={SKY}>
        {[[42, 92], [62, 84], [84, 84], [106, 72], [128, 68], [150, 48], [170, 36]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" />)}
      </g>
      <path d="M30 91 Q140 86 186 18" stroke={GOLD} strokeWidth="2.6" {...line} />
      <g className="shy-a shy-fade"><text x="52" y="40" {...num}>y = abˣ</text></g>
    </>
  ),
  /* Normal distribution, one standard deviation either side */
  us: (
    <>
      <path className="shy-a shy-fade" d="M78 94 V48 C90 26 98 20 110 20 S130 26 142 48 V94 Z" fill={SKY} opacity=".38" />
      <path d="M20 94 H200" stroke={PALE} strokeWidth="1.6" />
      <path d="M22 92 C50 90 62 76 78 48 C90 26 98 20 110 20 S130 26 142 48 C158 76 170 90 198 92" stroke={GOLD} strokeWidth="2.6" {...line} />
      <g className="shy-a shy-fade"><text x="110" y="72" textAnchor="middle" {...num}>68%</text><text x="110" y="110" textAnchor="middle" {...num}>μ</text></g>
    </>
  ),
};

const CSS = `
@keyframes shy-grow { from { clip-path: inset(0 100% 0 0 round 8px); } to { clip-path: inset(0 0 0 0 round 8px); } }
[dir=rtl] .shy-play .shy-grow { animation-name: shy-grow-rtl; }
@keyframes shy-grow-rtl { from { clip-path: inset(0 0 0 100% round 8px); } to { clip-path: inset(0 0 0 0 round 8px); } }
@keyframes shy-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes shy-fade { from { opacity: 0; } }
@keyframes shy-rise { from { opacity: 0; transform: translateY(8px); } }
.shy-draw { stroke-dasharray: 1; }
.shy-arm .shy-a { opacity: 0; }
.shy-play .shy-grow { animation: shy-grow .5s ease-out both; }
.shy-play .shy-draw { animation: shy-draw 1s ease-in-out .25s both; }
.shy-play .shy-fade { animation: shy-fade .4s ease-out .9s both; }
.shy-play .shy-rise { animation: shy-rise .4s ease-out both; }
@media (prefers-reduced-motion: reduce) { .shy-arm .shy-a { opacity: 1; } .shy-play .shy-a { animation: none !important; } }
`;

export default function SharjahYearPlan({ stages, head }: { stages: Stage[]; head: ReactNode }) {
  const [active, setActive] = useState(1);
  const [phase, setPhase] = useState<'' | 'shy-arm' | 'shy-play'>('');
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setPhase('shy-arm');
      else if (e.intersectionRatio >= 0.3) setPhase((p) => (p === 'shy-arm' ? 'shy-play' : p));
    }, { threshold: [0, 0.3] });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const pick = (i: number) => { setActive(i); setPhase('shy-play'); };
  const onKey = (e: KeyboardEvent) => {
    const rtl = document.documentElement.dir === 'rtl';
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = (active + step + stages.length) % stages.length;
    pick(i);
    document.getElementById(`shy-tab-${stages[i].key}`)?.focus({ preventScroll: true });
  };
  const [from, years] = SPAN[stages[active].key];

  return (
    <div ref={box} className={phase}>
      <style>{CSS}</style>
      <div className="grid lg:grid-cols-[1fr_1.25fr] gap-3 lg:gap-12 items-center mb-3 sm:mb-5">
        {head}
        <div role="tablist" aria-label="Choose a year group" onKeyDown={onKey} className="grid grid-cols-7 gap-y-1 sm:gap-y-1.5 pb-1 sm:pb-1.5 -mx-2 sm:mx-0">
          {YEARS.map((y, i) => {
            const on = i + 1 >= from && i + 1 < from + years;
            return (
              <div key={y} role="presentation" style={{ gridColumn: i + 1, gridRow: '1 / 5' }}
                className={`border-s last:border-e border-slate-200 text-center pt-1 text-[10px] sm:text-[12px] whitespace-nowrap transition-colors duration-300 ${on ? 'bg-[#fbf4e0] font-extrabold text-[#0a1f3d]' : 'font-semibold text-[#5b6b82]'}`}>
                {y}
              </div>
            );
          })}
          <span role="presentation" className="h-5 sm:h-6" style={{ gridColumn: 1, gridRow: 1 }} />
          {stages.map((s, i) => {
            const [c, n, r] = SPAN[s.key], on = i === active;
            return (
              <button key={s.key} type="button" role="tab" id={`shy-tab-${s.key}`} aria-selected={on} aria-controls={`shy-${s.key}`} tabIndex={on ? 0 : -1} onClick={() => pick(i)}
                style={{ gridColumn: `${c} / span ${n}`, gridRow: r + 1, animationDelay: `${i * 0.09}s` }}
                className={`shy-a shy-grow relative mx-[2px] sm:mx-[3px] min-h-[40px] sm:min-h-[42px] flex flex-col items-start justify-center rounded-lg border px-1.5 sm:px-3.5 py-0.5 cursor-pointer transition-colors ${on ? 'bg-[#0a1f3d] border-[#0a1f3d]' : 'bg-white border-[#b9c8de] hover:border-[#0f4a9b] hover:bg-[#f4f7fc]'}`}>
                <span className={`text-[13.5px] sm:text-[15px] font-extrabold leading-tight ${on ? 'text-[#f0c96a]' : 'text-[#0f4a9b]'}`}>{s.mark}</span>
                <span className={`text-[9.5px] min-[385px]:text-[10.5px] sm:text-[12px] font-semibold leading-tight tracking-tight sm:tracking-normal whitespace-nowrap ${on ? 'text-blue-100' : 'text-[#5b6b82]'}`}>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid rounded-2xl overflow-hidden border border-slate-200 bg-white">
        {stages.map((s, i) => (
          <div key={s.key} role="tabpanel" id={`shy-${s.key}`} aria-labelledby={`shy-tab-${s.key}`}
            className={`[grid-area:1/1] grid grid-cols-[1fr_112px] sm:grid-cols-[1fr_190px] lg:grid-cols-[1fr_300px] ${i === active ? '' : 'invisible [&_.shy-a]:![animation:none]'}`}>
            <div className="px-4 sm:px-6 py-3 sm:pt-5 sm:pb-3">
              <h3 className="text-[15.5px] sm:text-[20px] font-extrabold text-[#0a1f3d] leading-snug">{s.title}</h3>
              <ul className="hidden sm:flex flex-wrap gap-x-4 gap-y-0.5 mt-1.5 text-[13px] font-semibold text-[#0f4a9b]">
                {s.boards.split(' · ').map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
            <div className="lg:row-span-2 flex items-center justify-center p-1.5 lg:p-4 bg-[#0a1f3d] [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:16px_16px]">
              <svg viewBox="0 0 220 118" fill="none" aria-hidden="true" translate="no" style={{ direction: 'ltr' }} className="w-full max-sm:[&_text]:hidden">{FIGURES[s.key]}</svg>
            </div>
            <div className="col-span-2 lg:col-span-1 flex flex-col px-4 sm:px-6 pt-1.5 pb-3 sm:pt-0 sm:pb-5">
              <ul className="sm:hidden flex flex-wrap gap-x-3 gap-y-0.5 pb-2 text-[12px] font-semibold text-[#0f4a9b] leading-snug">
                {s.boards.split(' · ').map((b) => <li key={b}>{b}</li>)}
              </ul>
              <ul className="flex-1">
                {s.points.map((p, k) => (
                  <li key={p} className="shy-a shy-rise border-t border-slate-200 py-1.5 sm:py-2.5 text-[13px] sm:text-[14.5px] leading-snug sm:leading-relaxed text-[#2c3e5c]" style={{ animationDelay: `${0.25 + k * 0.15}s` }}>{p}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 pt-1 sm:pt-2">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} className="inline-flex items-center rounded-lg px-4 min-h-[38px] text-[13px] font-bold text-[#0a1f3d] hover:brightness-105" style={{ background: GOLD_BTN }}>{l.text}</a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
