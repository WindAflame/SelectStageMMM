import { useEffect, useState } from 'react'
import BossImage from '../BossImage.jsx'
import SiteButton from './SiteButton.jsx'
import { BOSS_CATALOG, CATALOG_GAMES, IMAGE_CREDIT, getCatalogBoss } from '../../lib/bossCatalog.js'

/**
 * Modal (MMM website style: white card, dark text) to choose a boss image:
 * a Robot Master from the catalog, a custom png/gif URL, or none (mock portrait).
 */
export default function BossImagePicker({ boss, onPick, onClose }) {
  const current = getCatalogBoss(boss.image)
  const [game, setGame] = useState(current?.game ?? 'mm1')
  const [url, setUrl] = useState(boss.image && !current ? boss.image : '')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const validUrl = /^https?:\/\/\S+$/i.test(url.trim())

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Choisir l’image du boss"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col bg-white text-left text-black shadow-2xl"
      >
        <div className="overflow-y-auto p-6">
          <h2 className="mb-4 text-2xl font-light">Image du boss</h2>

          <div role="tablist" className="mb-4 flex flex-wrap gap-1 border-b border-black/10">
            {CATALOG_GAMES.map((g) => (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={g.id === game}
                onClick={() => setGame(g.id)}
                className={`px-3 py-2 text-sm uppercase ${g.id === game ? 'border-b-2 border-mmm-lightblue text-mmm-lightblue' : 'text-black/60 hover:text-black'}`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {BOSS_CATALOG.filter((b) => b.game === game).map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => onPick({ image: b.id, name: b.name })}
                className={`flex flex-col items-center gap-1 p-2 hover:bg-black/5 ${boss.image === b.id ? 'outline-2 outline-mmm-lightblue' : ''}`}
              >
                <BossImage boss={{ ...b, image: b.id, color: '#a0a0a0' }} className="h-20 w-full" />
                <span className="text-center text-xs">{b.name}</span>
              </button>
            ))}
          </div>

          <label className="mt-6 flex flex-col gap-1 text-sm text-black/60">
            Ou une image personnalisée (URL d’un .png ou .gif)
            <div className="flex gap-2">
              <input
                className="flex-1 border-0 border-b border-black/30 bg-transparent py-2 text-black outline-none focus:border-mmm-lightblue focus:shadow-[0_1px_0_0_var(--color-mmm-lightblue)]"
                placeholder="https://…/boss.gif"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <SiteButton disabled={!validUrl} onClick={() => onPick({ image: url.trim() })}>Utiliser</SiteButton>
            </div>
          </label>

          <p className="mt-4 text-xs text-black/50">{IMAGE_CREDIT}</p>
        </div>

        <div className="flex justify-between border-t border-black/10 px-6 py-3">
          <button type="button" onClick={() => onPick({ image: '' })} className="px-3 py-2 text-sm uppercase text-black/60 hover:bg-black/5">
            Aucune image
          </button>
          <button type="button" onClick={onClose} className="px-3 py-2 text-sm uppercase text-mmm-lightblue hover:bg-black/5">
            Fermer
          </button>
        </div>
      </div>
    </div>
  )
}
