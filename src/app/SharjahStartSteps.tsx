import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FileText, Mic, Pause, Play, User, GraduationCap, MousePointer2 } from 'lucide-react';

/*
 * "How to start" on /maths-tutor-sharjah: three steps with a small animated screen that plays the
 * step being read (WhatsApp message, first lesson, weekly slot). The screen is decorative, every
 * fact in it is also in the step text. It stops when the visitor picks a step or presses pause,
 * and shows finished frames when reduced motion is on.
 */

const SCENE_MS = 6500;

type Step = { title: string; text: string };

/* Fades and lifts its content in after `d` seconds */
function In({ d, children, className = '', still }: { d: number; children: ReactNode; className?: string; still: boolean }) {
  return (
    <motion.div className={className} initial={still ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: still ? 0 : d, duration: 0.35, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}

function ChatScene({ still }: { still: boolean }) {
  const mine = 'ms-auto max-w-[84%] rounded-2xl rounded-ee-md bg-[#d9fdd3] px-3 py-1.5 sm:py-2 text-[12px] sm:text-[13px] leading-snug text-[#0a1f3d]';
  return (
    <div className="w-full max-w-[330px] rounded-2xl bg-[#f3eee6] shadow-[0_18px_40px_-22px_rgba(10,31,61,0.6)] overflow-hidden">
      <div className="flex items-center gap-2.5 bg-[#0b6156] px-3.5 py-1.5 sm:py-2.5 text-white">
        <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center"><GraduationCap className="w-4 h-4 text-[#0f4a9b]" /></span>
        <span className="text-[13px] font-bold" translate="no">Ustaad</span>
      </div>
      <div className="p-3 sm:p-3.5 space-y-2 sm:space-y-2.5">
        <In d={0.3} still={still} className={mine}><p>Hello, we live in Sharjah. Year 10, Cambridge IGCSE 0580.</p></In>
        <In d={1.5} still={still} className={`${mine} flex items-center gap-2.5`}>
          <span className="shrink-0 w-8 h-9 rounded bg-white border border-black/10 flex items-center justify-center"><FileText className="w-4 h-4 text-[#0f4a9b]" /></span>
          <span>Her last maths test</span>
        </In>
        <div className="relative">
          {!still && (
            <motion.div className="absolute start-0 top-0 inline-flex gap-1 rounded-2xl rounded-es-md bg-white px-3 py-3" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 2.3, duration: 1.3, times: [0, 0.1, 0.9, 1] }}>
              {[0, 1, 2].map((i) => <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#8a97a8] animate-bounce" style={{ animationDelay: `${i * 0.14}s` }} />)}
            </motion.div>
          )}
          <In d={3.6} still={still} className="max-w-[88%] rounded-2xl rounded-es-md bg-white px-3 py-1.5 sm:py-2 text-[12px] sm:text-[13px] leading-snug text-[#0a1f3d]">
            <p>Thank you. We will suggest a tutor who teaches this course.</p>
          </In>
        </div>
      </div>
    </div>
  );
}

function LessonScene({ still }: { still: boolean }) {
  const draw = (d: number, t: number) => ({ initial: still ? false as const : { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay: still ? 0 : d, duration: still ? 0 : t, ease: 'easeInOut' as const } });
  const line = (d: number, text: string, cls = '') => (
    <motion.p className={`whitespace-nowrap ${cls}`} initial={still ? false : { clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: still ? 0 : d, duration: 0.8, ease: 'linear' }}>{text}</motion.p>
  );
  return (
    <div className="w-full max-w-[400px] rounded-2xl bg-white shadow-[0_18px_40px_-22px_rgba(10,31,61,0.6)] overflow-hidden">
      <div className="flex items-center justify-between bg-[#0a1f3d] px-3.5 py-2 text-white">
        <span className="text-[12px] sm:text-[13px] font-bold">First lesson</span>
        <span className="text-[11px] font-semibold text-[#f0c96a]">15 minutes free</span>
      </div>
      <div className="grid grid-cols-[1fr_auto]">
        <div className="relative p-3 sm:p-4 bg-[linear-gradient(#e8eef8_1px,transparent_1px),linear-gradient(90deg,#e8eef8_1px,transparent_1px)] bg-[length:18px_18px]" dir="ltr" translate="no">
          <div className="grid grid-cols-[auto_1fr] gap-2 items-center">
            <div className="space-y-1.5 sm:space-y-2.5 font-mono text-[11.5px] sm:text-[13.5px] text-[#0a1f3d]">
              {line(0.3, 'x² − 4x + 3 = 0')}
              {line(1.3, '(x − 1)(x − 3) = 0')}
              {line(2.3, 'x = 1 or x = 3', 'font-bold text-[#0f4a9b]')}
            </div>
            <svg viewBox="0 0 120 120" className="w-full max-w-[120px] justify-self-end" fill="none">
              <path d="M14 76 H114 M26 10 V112" stroke="#8fa3bf" strokeWidth="1.6" />
              <motion.path d="M30 22 Q66 166 102 22" stroke="#C7A24A" strokeWidth="3" strokeLinecap="round" {...draw(2.6, 1.3)} />
              {[47.3, 84.7].map((x) => <motion.circle key={x} cx={x} cy="76" r="4.5" fill="#0f4a9b" initial={still ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: still ? 0 : 3.9, type: 'spring', stiffness: 320, damping: 14 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />)}
            </svg>
          </div>
        </div>
        <div className="flex flex-col gap-2 p-2 sm:p-2.5 bg-[#f4f7fc] border-s border-slate-200">
          {(['Tutor', 'Student'] as const).map((who, i) => (
            <div key={who} className={`w-[62px] sm:w-[74px] flex-1 min-h-[52px] rounded-lg flex flex-col items-center justify-center gap-1 ${i === 0 ? 'bg-[#0f4a9b] text-white' : 'bg-white border border-slate-200 text-[#0a1f3d]'}`}>
              {i === 0 ? <GraduationCap className="w-5 h-5" /> : <User className="w-5 h-5" />}
              <span className="text-[10.5px] font-semibold inline-flex items-center gap-1">{i === 0 && <Mic className="w-2.5 h-2.5" />}<span>{who}</span></span>
            </div>
          ))}
        </div>
      </div>
      <In d={4.4} still={still} className="flex items-center gap-2 border-t border-slate-200 px-3.5 py-2 text-[11.5px] sm:text-[12.5px] text-[#0a1f3d]">
        <span className="font-bold text-[#0f4a9b]">First target:</span><span>factorising quadratics</span>
      </In>
    </div>
  );
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIMES = ['5 pm', '6 pm', '7 pm'];

function WeekScene({ still }: { still: boolean }) {
  /* 0 empty, 1 Tuesday 5 pm booked, 2 moved to Saturday 6 pm. No lessons on Friday */
  const [phase, setPhase] = useState(still ? 1 : 0);
  useEffect(() => {
    if (still) return;
    const a = window.setTimeout(() => setPhase(1), 1300);
    const b = window.setTimeout(() => setPhase(2), 4000);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, [still]);
  const on = phase === 2 ? { day: 5, time: 1 } : { day: 1, time: 0 };
  return (
    <div className="w-full max-w-[400px] rounded-2xl bg-white shadow-[0_18px_40px_-22px_rgba(10,31,61,0.6)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-200 px-3.5 py-2 sm:py-2.5">
        <span className="text-[12.5px] sm:text-[13.5px] font-bold text-[#0a1f3d]">Weekly maths slot</span>
        <span key={phase} className="text-[11px] sm:text-[11.5px] font-semibold text-[#0f4a9b]">{phase === 0 ? 'Choose a time' : phase === 1 ? 'Every Tuesday, 5 pm' : 'Moved for mock week'}</span>
      </div>
      <div className="p-2.5 sm:p-3.5 grid grid-cols-[34px_repeat(7,minmax(0,1fr))] gap-1 sm:gap-1.5">
        <span />
        {DAYS.map((d, i) => <span key={d} className={`text-center text-[10px] sm:text-[11px] font-bold ${i === 4 ? 'text-slate-300' : i > 4 ? 'text-[#8a6d1c]' : 'text-[#4a5a72]'}`}>{d}</span>)}
        {TIMES.map((t, r) => [
          <span key={t} className="self-center text-[10px] sm:text-[11px] font-semibold text-[#4a5a72]">{t}</span>,
          ...DAYS.map((d, c) => {
            const active = phase > 0 && on.day === c && on.time === r;
            const was = phase === 2 && c === 1 && r === 0;
            return (
              <div key={t + d} className={`relative h-9 sm:h-12 rounded-md ${was ? 'border-2 border-dashed border-[#0f4a9b]/35' : c === 4 ? 'border border-slate-100' : c > 4 ? 'bg-[#fbf3dd]' : 'bg-[#eef3fb]'}`}>
                {active && (
                  <motion.div className="absolute inset-0 rounded-md bg-[#0f4a9b] flex items-center justify-center text-white" initial={still ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.div>
                )}
                {!still && ((phase === 0 && c === 1 && r === 0) || (phase === 1 && c === 5 && r === 1)) && (
                  <motion.span className="absolute left-1/2 top-1/2 z-10" initial={{ opacity: 0, x: 26, y: 34 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: phase === 0 ? 0.3 : 1.7, duration: 0.8, ease: 'easeInOut' }}>
                    <MousePointer2 className="w-5 h-5 fill-[#0a1f3d] text-white" />
                  </motion.span>
                )}
              </div>
            );
          }),
        ])}
      </div>
    </div>
  );
}

const SCENES = [ChatScene, LessonScene, WeekScene];

export default function SharjahStartSteps({ steps, children }: { steps: Step[]; children: ReactNode }) {
  const reduced = !!useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const playing = auto && seen && !reduced;

  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  /* Phones show the steps as a swipe row: keep it on the step that is playing */
  const show = (i: number) => {
    setActive(i);
    const el = row.current;
    if (!el || el.scrollWidth <= el.clientWidth + 4) return;
    const first = el.children[0] as HTMLElement;
    el.scrollTo({ left: (el.children[i] as HTMLElement).offsetLeft - first.offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => show((active + 1) % steps.length), SCENE_MS);
    return () => window.clearTimeout(t);
  }, [playing, active]);

  const onScroll = () => {
    const el = row.current;
    if (auto || !el || el.scrollWidth <= el.clientWidth + 4) return;
    const card = el.children[0] as HTMLElement;
    setActive(Math.min(steps.length - 1, Math.round(Math.abs(el.scrollLeft) / (card.offsetWidth + 12))));
  };

  const Scene = SCENES[active];
  const toggle = (cls: string) => (
    <button type="button" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause animation' : 'Play animation'}
      className={`${cls} shrink-0 w-9 h-9 rounded-full bg-white border border-slate-200 text-[#0a1f3d] items-center justify-center cursor-pointer hover:bg-[#f4f7fc]`}>
      {auto ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
    </button>
  );
  return (
    <div ref={root} className="grid md:grid-cols-[1.05fr_1fr]">
      <div className="relative h-[246px] sm:h-[310px] md:h-auto md:min-h-[372px] bg-[#dfe8f6] flex items-center justify-center p-4 sm:p-6">
        <div key={`${active}-${seen}`} className="w-full flex justify-center" aria-hidden="true">
          <Scene still={reduced || !seen} />
        </div>
        {!reduced && toggle('hidden md:flex absolute bottom-2 end-2')}
      </div>
      <div className="min-w-0 px-4 sm:px-8 pt-4 sm:pt-1.5 sm:pb-1 flex flex-col justify-center">
        <div ref={row} onScroll={onScroll} onPointerDown={(e) => { if (e.pointerType !== 'mouse') setAuto(false); }}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 px-4 scroll-px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-col sm:gap-0 sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {steps.map((st, i) => {
            const on = i === active;
            return (
              <div key={st.title} className={`relative snap-start shrink-0 w-[86%] sm:w-auto flex gap-3.5 sm:gap-5 p-3.5 sm:px-0 sm:py-4 rounded-xl sm:rounded-none border sm:border-0 sm:border-b sm:border-slate-200 transition-colors sm:bg-transparent ${on ? 'bg-[#f4f7fc] border-[#0f4a9b]/30' : 'bg-white border-slate-200'}`}>
                <span className={`shrink-0 w-5 sm:w-6 text-[26px] sm:text-[30px] font-extrabold leading-none transition-colors ${on ? 'text-[#0f4a9b]' : 'text-[#9fb3d1]'}`}>{i + 1}</span>
                <div>
                  <h3 className="flex text-[14.5px] sm:text-[16px] font-bold text-[#0a1f3d] leading-snug mb-0.5">
                    <button type="button" aria-current={on ? 'step' : undefined} onClick={() => { setAuto(false); show(i); }} className="text-start cursor-pointer after:absolute after:inset-0">{st.title}</button>
                  </h3>
                  <p className="text-[12.5px] sm:text-[13.5px] text-[#4a5a72] leading-relaxed">{st.text}</p>
                </div>
                {on && (
                  <motion.span key={`${active}-${playing}`} aria-hidden="true" className="hidden sm:block absolute inset-x-0 -bottom-px h-0.5 bg-[#0f4a9b] origin-left rtl:origin-right"
                    initial={{ scaleX: playing ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: playing ? SCENE_MS / 1000 : 0, ease: 'linear' }} />
                )}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1">{children}</div>
          {!reduced && toggle('flex md:hidden')}
        </div>
      </div>
    </div>
  );
}
