import { useState } from 'react'
import { useLang } from '../i18n/LangContext'

type Props = { src: string; poster: string; label: string; missing: string; muted?: boolean }

export function DemoVideo({ src, poster, label, missing, muted = false }: Props) {
  const { t } = useLang()
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className="bevel-in bg-desk">
      <div className="relative aspect-video">
        {started && !failed ? (
          <video
            src={src}
            poster={poster}
            aria-label={label}
            autoPlay
            controls
            loop
            muted={muted}
            playsInline
            preload="none"
            onError={() => setFailed(true)}
            className="absolute inset-0 size-full object-contain bg-lo"
          />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            disabled={failed}
            aria-label={`${t.ui.play}: ${label}`}
            className="group absolute inset-0 size-full p-0 border-0 bg-lo cursor-pointer disabled:cursor-default"
          >
            <img src={poster} alt="" className="size-full object-contain opacity-70 group-hover:opacity-90 group-disabled:opacity-40" />
            {!failed && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex items-center bg-face bevel px-4 py-2 text-acc group-hover:bg-tl group-hover:text-txt group-active:bevel-in">
                  <span aria-hidden="true">▶</span>
                </span>
              </span>
            )}
          </button>
        )}
      </div>
      {failed && <div className="px-2 py-1 text-xs text-star border-t-2 border-hi">{missing}</div>}
    </div>
  )
}
