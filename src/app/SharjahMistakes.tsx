import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Check, X } from 'lucide-react';

/*
 * "Common mistakes" on /maths-tutor-sharjah: pick a topic and see one short exam question, the
 * working that loses the mark, then the corrected working. All six topics are in the HTML; the
 * marking plays when the section scrolls into view and when a topic is picked.
 */

type Topic = { key: string; name: string; slip: string; fix: string };
/* t: words (translated), m: maths (never translated, always left to right) */
type Line = { t?: string; m?: string };
type Example = { ask: string; sum?: string; figure: ReactNode; wrong: Line[]; right: Line[] };

const AXIS = '#9fb3d1', INK = '#0a1f3d', BLUE = '#0f4a9b', GOLD = '#C7A24A';
const num = { fontSize: 10.5, fontWeight: 700, fill: INK };

const EXAMPLES: Record<string, Example> = {
  algebra: {
    ask: 'Expand and simplify', sum: '5 − 2(x − 3)',
    figure: (
      <>
        <text x="75" y="62" textAnchor="middle" fontSize="25" fontWeight="800" fill={INK}>−2(x − 3)</text>
        <path d="M42 40 Q58 16 79 40" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M42 40 Q76 -8 112 40" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
    wrong: [{ m: '= 5 − 2x − 6' }, { m: '= −2x − 1' }],
    right: [{ m: '= 5 − 2x + 6' }, { m: '= 11 − 2x' }],
  },
  geometry: {
    ask: 'AB is a diameter. Find angle ACB and give a reason.',
    figure: (
      <>
        <path d="M20 76 A55 55 0 0 1 130 76 Z" stroke={AXIS} strokeWidth="2" />
        <path d="M20 76 L51.8 26.2 L130 76" stroke={BLUE} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M47 33.8 L54.5 38.6 L59.4 31" stroke={GOLD} strokeWidth="2.2" />
        <text x="10" y="86" {...num}>A</text><text x="133" y="86" {...num}>B</text><text x="42" y="20" {...num}>C</text>
      </>
    ),
    wrong: [{ m: '∠ACB = 90°' }, { t: 'Reason left blank' }],
    right: [{ m: '∠ACB = 90°' }, { t: 'Angle in a semicircle is 90°' }],
  },
  trig: {
    ask: 'Find x to 3 significant figures.',
    figure: (
      <>
        <path d="M22 80 L110 80 L110 6 Z" stroke={BLUE} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M101 80 V71 H110" stroke={AXIS} strokeWidth="1.8" />
        <path d="M46 80 A24 24 0 0 0 40.4 64.6" stroke={GOLD} strokeWidth="2.2" />
        <text x="50" y="74" {...num}>40°</text><text x="55" y="38" {...num}>8</text><text x="117" y="47" {...num}>x</text>
      </>
    ),
    wrong: [{ t: 'Calculator in radians' }, { m: '8 sin 40 = 5.96' }],
    right: [{ t: 'Calculator in degrees' }, { m: '8 sin 40° = 5.14' }],
  },
  calculus: {
    ask: 'Find the maximum value of', sum: 'y = 6x − x²',
    figure: (
      <>
        <path d="M8 78 H144 M15 6 V86" stroke={AXIS} strokeWidth="1.8" />
        <path d="M15 78 Q75 -46 135 78" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M75 78 V16 M75 16 H15" stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx="75" cy="16" r="4" fill={GOLD} />
        <text x="72" y="89" {...num}>3</text><text x="4" y="20" {...num}>9</text>
      </>
    ),
    wrong: [{ m: '6 − 2x = 0, x = 3' }, { t: 'Maximum value:', m: '3' }],
    right: [{ m: 'y = 6(3) − 3² = 9' }, { t: 'Maximum value:', m: '9' }],
  },
  stats: {
    ask: 'The bar from 10 to 30 has frequency density 1.5. Find the frequency.',
    figure: (
      <>
        <rect x="25" y="47" width="27.5" height="29" fill="#dbe6f7" stroke={AXIS} />
        <rect x="52.5" y="22" width="55" height="54" fill={BLUE} />
        <rect x="107.5" y="40" width="27.5" height="36" fill="#dbe6f7" stroke={AXIS} />
        <path d="M25 8 V76 H142" stroke={AXIS} strokeWidth="1.8" />
        <path d="M25 22 H52" stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 3" />
        <text x="5" y="26" {...num}>1.5</text><text x="47" y="88" {...num}>10</text><text x="102" y="88" {...num}>30</text>
      </>
    ),
    wrong: [{ t: 'Bar height:', m: '1.5' }, { t: 'Frequency:', m: '1.5' }],
    right: [{ m: '1.5 × 20 = 30' }, { t: 'Frequency:', m: '30' }],
  },
  prob: {
    ask: '2 red and 3 blue balls. Two are taken without replacement. Find the chance that both are red.',
    figure: (
      <>
        <path d="M14 46 L64 70 M76 70 L124 58 M76 70 L124 82 M76 22 L124 34" stroke={AXIS} strokeWidth="1.8" />
        <path d="M14 46 L64 22 M76 22 L124 10" stroke={BLUE} strokeWidth="2.6" />
        <text x="24" y="26" {...num}>2/5</text><text x="86" y="11" {...num}>1/4</text>
        {[[70, 22, 1], [131, 10, 1], [131, 34, 0], [70, 70, 0], [131, 58, 1], [131, 82, 0]].map(([x, y, red]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill={red ? '#c2412c' : BLUE} />
        ))}
      </>
    ),
    wrong: [{ m: '2/5 + 1/4' }, { m: '= 13/20' }],
    right: [{ m: '2/5 × 1/4' }, { m: '= 1/10' }],
  },
};

const CSS = `
@keyframes shm-write { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes shm-pop { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
@keyframes shm-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes shm-strike { from { transform: scaleX(0); } to { transform: none; } }
.shm-arm .shm-a { opacity: 0; }
.shm-play .shm-write { animation: shm-write .55s linear both; }
.shm-play .shm-pop { animation: shm-pop .3s ease-out both; }
.shm-play .shm-fade { animation: shm-fade .4s ease-out both; }
.shm-play .shm-strike { animation: shm-strike .3s ease-out both; }
@media (prefers-reduced-motion: reduce) { .shm-arm .shm-a { opacity: 1; } .shm-play .shm-a { animation: none; } }
`;
const at = (s: number) => ({ animationDelay: `${s}s` });

function Working({ lines, start, wrong }: { lines: Line[]; start: number; wrong?: boolean }) {
  return (
    <div className="space-y-0 sm:space-y-0.5 text-[15px] sm:text-[19px] font-bold leading-snug text-[#0a1f3d]">
      {lines.map((l, i) => {
        const last = i === lines.length - 1;
        return (
          <p key={i} className="shm-a shm-write w-fit px-0.5 pb-1" style={at(start + i * 0.55)}>
            <span className="relative inline-flex items-baseline gap-1.5">
              {l.t && <span className={l.m ? 'text-[13px] sm:text-[15px] font-semibold' : 'text-[14px] sm:text-[16px]'}>{l.t}</span>}
              {l.m && <span dir="ltr" translate="no" className="font-mono tracking-tight">{l.m}</span>}
              {wrong && last && (
                <svg aria-hidden="true" viewBox="0 0 100 6" preserveAspectRatio="none" className="shm-a shm-strike absolute -inset-x-0.5 -bottom-1.5 h-[6px] w-[calc(100%+4px)] origin-left rtl:origin-right" style={at(start + 1.2)}>
                  <path d="M1 4 Q13 0 25 3.5 T50 3.5 T75 3 T99 2.5" fill="none" stroke="#c2412c" strokeWidth="2.4" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                </svg>
              )}
            </span>
          </p>
        );
      })}
    </div>
  );
}

function Side({ good, title, lines, text, start }: { good?: boolean; title: string; lines: Line[]; text: string; start: number }) {
  const Icon = good ? Check : X;
  return (
    <div className={`flex flex-col px-4 sm:px-6 py-3 sm:py-5 border-t ${good ? 'bg-[#f3faf5] border-[#cfe8d8] sm:border-s' : 'bg-white border-slate-200'}`}>
      <div className="flex items-center justify-between mb-1.5 sm:mb-3">
        <p className={`text-[12px] sm:text-[13px] font-extrabold ${good ? 'text-[#17663a]' : 'text-[#a8341f]'}`}>{title}</p>
        <span aria-hidden="true" className={`shm-a shm-pop w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white ${good ? 'bg-[#1f8a4c]' : 'bg-[#c2412c]'}`} style={at(start + 1.25)}>
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
        </span>
      </div>
      <Working lines={lines} start={start} wrong={!good} />
      <p className="shm-a shm-fade mt-2 sm:mt-auto sm:pt-4 text-[13px] sm:text-[14.5px] leading-snug sm:leading-relaxed text-[#2c3e5c]" style={at(start + 1.3)}>{text}</p>
    </div>
  );
}

export default function SharjahMistakes({ topics }: { topics: Topic[] }) {
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<'' | 'shm-arm' | 'shm-play'>('');
  const box = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setPhase('shm-arm');
      else if (e.intersectionRatio >= 0.35) setPhase((p) => (p === 'shm-arm' ? 'shm-play' : p));
    }, { threshold: [0, 0.35] });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const pick = (i: number) => {
    setActive(i);
    setPhase('shm-play');
    const row = tabs.current, tab = row?.children[i] as HTMLElement | undefined;
    if (!row || !tab) return;
    const r = row.getBoundingClientRect(), t = tab.getBoundingClientRect();
    row.scrollBy({ left: t.left + t.width / 2 - (r.left + r.width / 2), behavior: 'smooth' });
  };
  const onKey = (e: KeyboardEvent) => {
    const rtl = document.documentElement.dir === 'rtl';
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = (active + step + topics.length) % topics.length;
    pick(i);
    (tabs.current?.children[i] as HTMLElement).focus({ preventScroll: true });
  };

  return (
    <div ref={box} className={`${phase} rounded-2xl overflow-hidden bg-white border border-slate-200 md:grid md:grid-cols-[232px_1fr]`}>
      <style>{CSS}</style>
      <div ref={tabs} role="tablist" aria-label="Topic" onKeyDown={onKey}
        className="flex md:flex-col overflow-x-auto md:overflow-visible gap-1.5 md:gap-1 p-2.5 md:p-3 bg-[#0a1f3d] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {topics.map((t, i) => (
          <button key={t.key} type="button" role="tab" id={`shm-tab-${t.key}`} aria-selected={i === active} aria-controls={`shm-${t.key}`} tabIndex={i === active ? 0 : -1} onClick={() => pick(i)}
            className={`shrink-0 md:flex-1 rounded-lg px-3.5 md:px-4 py-2 text-start text-[13px] md:text-[14.5px] font-bold leading-snug whitespace-nowrap md:whitespace-normal cursor-pointer transition-colors ${i === active ? 'bg-white text-[#0a1f3d]' : 'text-blue-100/85 hover:bg-white/10'}`}>
            {t.name}
          </button>
        ))}
      </div>
      <div className="grid">
        {topics.map((t, i) => {
          const ex = EXAMPLES[t.key];
          return (
            <div key={t.key} role="tabpanel" id={`shm-${t.key}`} aria-labelledby={`shm-tab-${t.key}`}
              className={`[grid-area:1/1] flex flex-col ${i === active ? '' : 'invisible [&_.shm-a]:![animation:none]'}`}>
              <div className="flex items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 py-2.5 sm:py-3.5">
                <div>
                  <h3 className="sr-only">{t.name}</h3>
                  <p className="text-[14px] sm:text-[17px] font-semibold text-[#0a1f3d] leading-snug">{ex.ask}</p>
                  {ex.sum && <p dir="ltr" translate="no" className="w-fit font-mono font-bold text-[16px] sm:text-[20px] text-[#0a1f3d]">{ex.sum}</p>}
                </div>
                <svg viewBox="0 0 150 92" fill="none" aria-hidden="true" translate="no" style={{ direction: 'ltr' }} className="shrink-0 w-[124px] sm:w-[168px]">{ex.figure}</svg>
              </div>
              <div className="flex-1 grid sm:grid-cols-2">
                <Side title="Where marks go" lines={ex.wrong} text={t.slip} start={0.2} />
                <Side good title="What we do" lines={ex.right} text={t.fix} start={1.9} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
