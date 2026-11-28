import BossImage from './BossImage.jsx'
import { getLockedPortrait } from '../lib/resources.js'

export default function BossTile({ boss, defeated, locked, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={locked}
      className="group flex flex-col items-center gap-3 focus:outline-none disabled:cursor-not-allowed"
      aria-label={locked ? 'Final boss locked' : `${boss.name}${defeated ? ' (defeated)' : ''}`}
    >
      <div
        className={`pixel-frame relative aspect-square w-full max-w-36 overflow-hidden bg-black transition-transform ${locked ? '' : 'group-hover:scale-105 group-focus-visible:scale-105'}`}
      >
        {locked ? (
          <img src={getLockedPortrait()} alt="" className="image-pixelated size-full grayscale" />
        ) : (
          <BossImage boss={boss} className={`size-full p-1 ${defeated ? 'opacity-30' : ''}`} />
        )}
        {!locked && (
          <span className="pointer-events-none absolute inset-0 border-4 border-mm-yellow opacity-0 group-hover:animate-pulse group-hover:opacity-100 group-focus-visible:opacity-100" />
        )}
        {defeated && (
          <span className="font-pixel absolute inset-x-0 bottom-2 text-center text-[9px] text-mm-yellow">DEFEATED</span>
        )}
      </div>
      <span className={`font-pixel text-center text-[10px] leading-tight ${locked ? 'text-white/40' : 'text-white'}`}>
        {locked ? '???' : boss.name.toUpperCase()}
      </span>
    </button>
  )
}
