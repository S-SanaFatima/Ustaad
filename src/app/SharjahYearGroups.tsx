import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check } from 'lucide-react';

/*
 * "By year group" on /maths-tutor-sharjah: one row of tabs and one block of text. All five
 * courses are in the HTML; the text fades in when the section scrolls into view or a tab is picked.
 */

export type Stage = { key: string; mark: string; label: string; title: string; boards: string; points: string[]; links: { href: string; text: string }[] };

const GOLD = 'linear-gradient(90deg, #C7A24A 0%, #A8892A 50%, #7A5E10 100%)';
const CSS = `
@keyframes shy-in { from { opacity: 0; transform: translateY(8px); } }
.shy-arm .shy-a { opacity: 0; }
.shy-play .shy-a { animation: shy-in .45s ease-out both; }
@media (prefers-reduced-motion: reduce) { .shy-arm .shy-a { opacity: 1; } .shy-play .shy-a { animation: none !important; } }
`;

export default function SharjahYearGroups({ stages }: { stages: Stage[] }) {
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
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = (active + step + stages.length) % stages.length;
    pick(i);
    document.getElementById(`shy-tab-${stages[i].key}`)?.focus({ preventScroll: true });
  };

  return (
    <div ref={box} className={phase}>
      <style>{CSS}</style>
      <div role="tablist" aria-label="Choose a year group" onKeyDown={onKey} className="flex justify-between sm:justify-start sm:gap-10 border-b border-slate-200">
        {stages.map((s, i) => (
          <button key={s.key} type="button" role="tab" id={`shy-tab-${s.key}`} aria-selected={i === active} aria-controls={`shy-${s.key}`} tabIndex={i === active ? 0 : -1} onClick={() => pick(i)}
            className={`-mb-px min-h-[46px] px-1 border-b-[3px] text-[14px] sm:text-[17px] font-bold whitespace-nowrap cursor-pointer transition-colors ${i === active ? 'border-[#C7A24A] text-[#0a1f3d]' : 'border-transparent text-[#5b6b82] hover:text-[#0f4a9b]'}`}>
            {s.mark}
          </button>
        ))}
      </div>
      <div className="grid pt-5 sm:pt-8">
        {stages.map((s, i) => (
          <div key={s.key} role="tabpanel" id={`shy-${s.key}`} aria-labelledby={`shy-tab-${s.key}`}
            className={`[grid-area:1/1] grid content-start md:grid-cols-2 gap-5 md:gap-16 ${i === active ? '' : 'invisible [&_.shy-a]:![animation:none]'}`}>
            <div className="shy-a">
              <p className="text-[13px] sm:text-[14px] font-semibold text-[#5b6b82]">{s.label}</p>
              <h3 className="mt-1 text-[18px] sm:text-[24px] font-extrabold text-[#0a1f3d] leading-snug text-balance">{s.title}</h3>
              <p className="mt-2 text-[13px] sm:text-[14.5px] leading-relaxed text-[#4a5a72]">{s.boards}</p>
              <div className="hidden md:flex flex-wrap gap-2.5 mt-5"><Links stage={s} /></div>
            </div>
            <div className="shy-a" style={{ animationDelay: '.12s' }}>
              <ul className="space-y-3 sm:space-y-4">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[14px] sm:text-[15.5px] leading-snug sm:leading-relaxed text-[#2c3e5c]">
                    <Check className="shrink-0 w-[18px] h-[18px] mt-px sm:mt-1 text-[#0f4a9b]" strokeWidth={2.5} aria-hidden="true" /><span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="flex md:hidden flex-wrap gap-2.5 mt-5"><Links stage={s} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Links({ stage }: { stage: Stage }) {
  return stage.links.map((l) => (
    <a key={l.href} href={l.href} className="inline-flex items-center rounded-lg px-4 min-h-[42px] text-[14px] font-bold text-[#0a1f3d] hover:brightness-105" style={{ background: GOLD }}>{l.text}</a>
  ));
}
