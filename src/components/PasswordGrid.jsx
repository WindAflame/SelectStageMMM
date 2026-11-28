import { GRID_COLS, GRID_ROWS, cellLabel } from '../lib/password.js'

/** 5x5 password grid. Read-only unless `onToggle` is provided. */
export default function PasswordGrid({ lit, onToggle }) {
  const interactive = Boolean(onToggle)
  return (
    <div className="mx-auto inline-grid grid-cols-[auto_repeat(5,2.5rem)] gap-1 font-pixel text-[10px]">
      <span />
      {GRID_COLS.map((c) => (
        <span key={c} className="flex items-end justify-center pb-1 text-mm-cyan">{c}</span>
      ))}
      {GRID_ROWS.map((r, row) => (
        <div key={r} className="contents">
          <span className="flex items-center pr-2 text-mm-cyan">{r}</span>
          {Array.from({ length: 5 }, (_, col) => {
            const i = row * 5 + col
            const on = lit.has(i)
            return (
              <button
                key={i}
                type="button"
                disabled={!interactive}
                onClick={() => onToggle?.(i)}
                aria-label={`${cellLabel(i)}${on ? ' (activé)' : ''}`}
                aria-pressed={interactive ? on : undefined}
                className={`flex size-10 items-center justify-center border-2 border-mm-cyan/60 bg-black ${interactive ? 'cursor-pointer hover:bg-white/10' : 'cursor-default'}`}
              >
                {on && <span className="size-5 rounded-full bg-mm-red shadow-[inset_-3px_-3px_0_0_rgba(0,0,0,0.35)]" />}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
