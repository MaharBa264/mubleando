import Link from 'next/link';
import { CabinetNarrative } from '@/components/home/CabinetNarrative';
import { HelpIntro } from '@/components/HelpIntro';
import { ExpressiveText } from '@/components/ui/ExpressiveText';

function CabinetStudy() {
  return (
    <figure className="home-study min-w-0" aria-labelledby="study-caption">
      <svg viewBox="0 0 440 370" className="block h-auto w-full" role="img" aria-label="Estudio axonométrico de un mueble de tablero con estantes, despiece y cotas esquemáticas">
        <g fill="none" stroke="var(--border-strong)" strokeWidth=".8" strokeDasharray="4 5" opacity=".7">
          <path d="M68 100 226 27 383 107V284L226 357 68 277Z"/>
          <path d="M68 100 226 179 383 107M226 179V357"/>
          <path d="M46 103V284M40 103H52M40 284H52M73 300 220 373M73 294V306M220 367V379"/>
        </g>
        <g stroke="var(--text)" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M105 111 238 48 347 103 214 168Z" fill="var(--surface-2)"/>
          <path d="M105 111 214 168V324L105 268Z" fill="var(--surface)"/>
          <path d="M214 168 347 103V259L214 324Z" fill="var(--bg)"/>
          <path d="M225 174 335 120V249L225 303Z" fill="var(--surface-2)"/>
          <path d="M225 216 335 162 315 152 205 206Z" fill="var(--surface)"/>
          <path d="M225 216 335 162V171L225 225Z" fill="var(--accent)"/>
          <path d="M225 261 335 207 315 197 205 251Z" fill="var(--surface)"/>
          <path d="M225 261 335 207V216L225 270Z" fill="var(--accent)"/>
          <path d="M225 303 335 249 315 239 205 293Z" fill="var(--surface)"/>
          <path d="M105 111 214 168 225 163 116 106Z" fill="var(--brand-brass)"/>
          <path d="M214 168 225 163V318L214 324Z" fill="var(--brand-brass)"/>
        </g>
        <g fill="none" stroke="var(--accent)" strokeWidth="1">
          <path d="M285 88 340 61H399M300 211 360 181H408"/>
          <circle cx="285" cy="88" r="3" fill="var(--accent)"/>
          <circle cx="300" cy="211" r="3" fill="var(--accent)"/>
        </g>
        <g fill="var(--text-muted)" fontFamily="monospace" fontSize="10">
          <text x="343" y="54">01 / TABLERO</text>
          <text x="354" y="174">02 / UNIÓN</text>
          <text x="36" y="202" transform="rotate(-90 36 202)">ALTO</text>
          <text x="100" y="333" transform="rotate(26 100 333)">PROFUNDIDAD</text>
        </g>
      </svg>
      <figcaption id="study-caption" className="flex justify-between gap-2 border-t border-border pt-3 font-mono text-xs text-muted">
        <span>FIG. 01 / ESTUDIO DE MOBILIARIO</span><span>Sin escala</span>
      </figcaption>
    </figure>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-8">
      <section className="home-hero grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]" aria-labelledby="home-title">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-xs tracking-widest text-accent">MUBLEANDO / TALLER DIGITAL</p>
          <h1 id="home-title" className="home-title">
            <span className="block"><ExpressiveText text="Diseñá." /></span>
            <span className="block"><ExpressiveText text="Creá." /></span>
            <span className="home-title-accent block"><ExpressiveText text="Construí." /></span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">De una idea a un mueble real. Diseñá por paneles, organizá tus ambientes y llevá al taller el despiece y el plano de cortes.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/proyectos" className="inline-flex min-h-11 items-center rounded-control bg-accent px-5 py-3 font-semibold text-accent-contrast hover:bg-accent-hover">Abrir mis proyectos <span aria-hidden className="ml-3">↗</span></Link>
            <Link href="/ayuda" className="inline-flex min-h-11 items-center rounded-control border border-border-strong bg-surface px-4 py-3 text-sm font-medium hover:bg-surface-2">Cómo se usa</Link>
          </div>
        </div>
        <CabinetStudy />
      </section>
      <section aria-labelledby="home-access" className="border-t border-border pt-7">
        <h2 id="home-access" className="mb-4 font-mono text-xs tracking-widest text-muted">01 / ACCESOS AL TALLER</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { number: '01', href: '/proyectos', title: 'Proyectos', description: 'Creá un proyecto, retomá tus muebles y abrí sus ambientes.' },
            { number: '02', href: '/bibliotecas', title: 'Bibliotecas', description: 'Administrá materiales, herrajes, métodos y precios.' },
            { number: '03', href: '/ayuda', title: 'Ayuda', description: 'Aprendé a usar las herramientas y consultá la guía.' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="group flex min-h-36 flex-col justify-between rounded-card border border-border bg-surface p-4 hover:border-accent">
              <span className="font-mono text-xs text-accent">{item.number} <span aria-hidden className="float-right">↗</span></span>
              <span className="mt-3 font-display text-xl font-bold">{item.title}</span>
              <span className="mt-1 text-sm text-muted">{item.description}</span>
            </Link>
          ))}
        </div>
      </section>
      <CabinetNarrative />
      <div className="mt-8"><HelpIntro /></div>
    </div>
  );
}
