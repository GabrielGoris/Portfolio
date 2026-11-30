import { DemoVideo } from '../components/DemoVideo'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LangContext'

const STACK = ['React', 'TypeScript', 'Vite', 'Tailwind', 'Capacitor', 'Vercel']

export function Horizon() {
  const { t } = useLang()
  return (
    <>
      <div className="label">{t.horizon.label}</div>
      <h2 className="text-[22px]">Horizon</h2>
      <p>{t.horizon.desc}</p>
      {STACK.map((s) => (
        <span key={s} className="chip">
          {s}
        </span>
      ))}
      <div className="mt-3 mb-4">
        <a className="btn" href={profile.horizon.site} target="_blank" rel="noreferrer">
          {t.horizon.site}
        </a>
      </div>
      <DemoVideo
        src={profile.horizon.video}
        poster={profile.horizon.poster}
        label={t.horizon.videoLabel}
        missing={t.horizon.videoMissing}
        muted
      />
    </>
  )
}
