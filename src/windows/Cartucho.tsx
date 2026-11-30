import { DemoVideo } from '../components/DemoVideo'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LangContext'

const STACK = ['React 19', 'TypeScript', 'Electron', 'React Three Fiber', 'tRPC', 'TanStack Query', 'Zod', 'SQLite', 'Vitest']

export function Cartucho() {
  const { t } = useLang()
  const c = t.cartucho
  const p = profile.cartucho

  return (
    <div className="mx-auto max-w-[880px]">
      <div className="label">{c.label}</div>
      <h2 className="text-[22px] text-pink">Cartucho</h2>
      <p>{c.desc}</p>
      {STACK.map((s) => (
        <span key={s} className="chip">
          {s}
        </span>
      ))}
      <div className="mt-3 mb-4">
        <a className="btn" href={p.site} target="_blank" rel="noreferrer">
          {c.site}
        </a>
        <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
          {c.code}
        </a>
      </div>

      <figure className="m-0 mb-4 bevel-in bg-lo">
        <video
          src={p.stage}
          poster={p.stagePoster}
          aria-label={c.stageLabel}
          autoPlay
          loop
          muted
          playsInline
          className="block w-full aspect-video object-cover"
        />
        <figcaption className="px-2 py-0.5 text-xs text-mut border-t-2 border-hi bg-face">{c.stageCaption}</figcaption>
      </figure>

      <h3 className="text-[15px] text-acc">{c.stepsTitle}</h3>
      <ol className="m-0 mb-4 p-0 list-none grid gap-2 grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
        {c.steps.map((s, i) => (
          <li key={s.title} className="bevel-in bg-desk px-3 py-2">
            <div className="text-[13px] text-txt">
              <span className="text-pink">{String(i + 1).padStart(2, '0')}</span> {s.title}
            </div>
            <div className="text-xs text-mut leading-snug">{s.text}</div>
          </li>
        ))}
      </ol>

      <DemoVideo src={p.video} poster={p.poster} label={c.videoLabel} missing={c.videoMissing} />
    </div>
  )
}
