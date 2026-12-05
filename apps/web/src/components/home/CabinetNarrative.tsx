'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

type Vec = readonly [number, number, number];
type Panel = { id: string; origin: Vec; size: Vec; explode: Vec; tone: 'wood' | 'brass' };
const panels: Panel[] = [
  { id: 'back', origin: [0, 0, 0], size: [100, 5, 126], explode: [0, -46, 0], tone: 'wood' },
  { id: 'left', origin: [0, 5, 0], size: [6, 54, 126], explode: [-35, 0, 0], tone: 'wood' },
  { id: 'right', origin: [94, 5, 0], size: [6, 54, 126], explode: [35, 0, 0], tone: 'wood' },
  { id: 'bottom', origin: [6, 5, 0], size: [88, 54, 6], explode: [0, 0, -25], tone: 'wood' },
  { id: 'shelf1', origin: [6, 5, 42], size: [88, 54, 5], explode: [0, 45, 0], tone: 'brass' },
  { id: 'shelf2', origin: [6, 5, 82], size: [88, 54, 5], explode: [0, 57, 6], tone: 'brass' },
  { id: 'top', origin: [6, 5, 120], size: [88, 54, 6], explode: [0, 0, 32], tone: 'wood' },
];
const project = ([x,y,z]: Vec) => [240 + (x-50)*1.45 - (y-29)*1.05, 235 + (x-50)*.65 + (y-29)*.54 - (z-63)*1.65];
const points = (...p: Vec[]) => p.map(v=>project(v).join(',')).join(' ');
function PanelShape({ panel }: {panel: Panel}) {
  const [x,y,z] = panel.origin;
  const [w,d,h] = panel.size;
  const accent = panel.tone === 'brass';
  return <g data-panel={panel.id} stroke="var(--text)" strokeWidth="1" strokeLinejoin="round">
    <polygon points={points([x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h])} fill={accent?'var(--brand-brass)':'var(--surface-2)'}/>
    <polygon points={points([x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h])} fill={accent?'var(--accent)':'var(--surface)'}/>
    <polygon points={points([x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h])} fill={accent?'var(--accent)':'var(--surface-2)'}/>
  </g>;
}

const chapters = [
  { n:'01', title:'Una idea, un mueble.', text:'Empezá por el volumen y las medidas. Cada tablero tiene un lugar y una función.' },
  { n:'02', title:'Todo tiene su pieza.', text:'Separá visualmente los paneles. El despiece te ayuda a entender cómo se construye el mueble.' },
  { n:'03', title:'Del diseño al taller.', text:'Medidas, cantos y materiales: la información necesaria para pasar a la fabricación.' },
] as const;

export function CabinetNarrative() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1,v));
    const ease = (v:number) => v*v*(3-2*v);
    const groups = Array.from(el.querySelectorAll<SVGGElement>('[data-panel]'));
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const travel = Math.max(1, r.height - window.innerHeight*.72);
      const p = mq.matches ? 0 : clamp((window.innerHeight*.18 - r.top)/travel);
      const spread = ease(clamp((p-.12)/.56));
      const detail = ease(clamp((p-.64)/.30));
      for (const g of groups) {
        const panel = panels.find(v=>v.id===g.dataset.panel);
        if (!panel) continue;
        const [dx,dy,dz] = panel.explode;
        g.setAttribute('transform', `translate(${(dx*1.45-dy*1.05)*spread} ${(dx*.65+dy*.54-dz*1.65)*spread})`);
      }
      el.style.setProperty('--narrative-progress', String(p));
      el.style.setProperty('--narrative-detail', String(detail));
      el.style.setProperty('--narrative-spread', String(spread));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive:true });
    window.addEventListener('resize', schedule);
    mq.addEventListener('change', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mq.removeEventListener('change', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section ref={root} className="cabinet-narrative" aria-labelledby="narrative-title">
      <div className="narrative-heading border-t border-border pt-7">
        <p className="font-mono text-xs tracking-widest text-accent">02 / DEL VOLUMEN A LA PIEZA</p>
        <h2 id="narrative-title" className="mt-3 font-display text-3xl font-bold sm:text-4xl">Construir es entender.</h2>
      </div>
      <div className="narrative-layout">
        <figure className="narrative-figure min-w-0">
          <svg viewBox="0 0 480 470" className="block h-auto w-full" role="img" aria-label="Estudio esquemático de un mueble de siete tableros que se separan al desplazarse por la página">
            <g fill="none" stroke="var(--border-strong)" strokeWidth=".8" strokeDasharray="3 5" opacity=".55">
              <path d="M82 235H398M240 32V430"/>
              <circle cx="240" cy="235" r="165"/>
            </g>
            {panels.map(panel=><PanelShape key={panel.id} panel={panel}/>)}
            <g className="narrative-measures" fill="none" stroke="var(--accent)" strokeWidth="1">
              <path d="M42 120V350M34 120H50M34 350H50M115 417H365M115 409V425M365 409V425"/>
              <g fill="var(--accent)" stroke="none" fontFamily="monospace" fontSize="11">
                <text x="29" y="235" transform="rotate(-90 29 235)" textAnchor="middle">ALTO</text>
                <text x="240" y="440" textAnchor="middle">ANCHO</text>
                <text x="355" y="60" textAnchor="end">07 / PANELES</text>
              </g>
            </g>
          </svg>
          <figcaption className="flex justify-between gap-3 border-t border-border py-3 font-mono text-xs text-muted"><span>FIG. 02 / ENSAMBLE</span><span>Esquema sin escala</span></figcaption>
          <div aria-hidden="true" className="narrative-progress"><span/></div>
        </figure>
        <div className="narrative-chapters">
          {chapters.map(chapter=>(
            <div key={chapter.n} className="narrative-chapter">
              <span className="font-mono text-xs tracking-widest text-accent">FASE / {chapter.n}</span>
              <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{chapter.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted">{chapter.text}</p>
              {chapter.n==='03' && <Link href="/proyectos" className="mt-5 inline-flex min-h-11 items-center rounded-control bg-accent px-4 py-2 font-semibold text-accent-contrast hover:bg-accent-hover">Ir al taller <span aria-hidden className="ml-2">↗</span></Link>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
