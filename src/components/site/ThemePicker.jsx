import { STAGE_THEMES, stageThemeStyle } from '../../lib/resources.js'

/** Grid of select-screen themes (MM1 to MM11), each shown as a tiny 3x3 preview. */
export default function ThemePicker({ value, onChange }) {
  return (
    <div role="radiogroup" aria-label="Stage select background" className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {STAGE_THEMES.map((theme) => {
        const selected = theme.id === value
        return (
          <button
            key={theme.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(theme.id)}
            className={`flex flex-col gap-2 p-2 text-left transition hover:bg-white/10 ${selected ? 'bg-white/[0.125] outline-2 outline-mmm-lightblue' : ''}`}
          >
            <div className="grid aspect-[4/3] w-full grid-cols-3 gap-1.5 p-2" style={stageThemeStyle(theme.id)}>
              {Array.from({ length: 9 }, (_, i) => (
                <span
                  key={i}
                  className={`border-2 border-mm-cyan ${i === 4 ? 'bg-black/80' : 'bg-black/50'}`}
                />
              ))}
            </div>
            <span className="text-sm">{theme.label}</span>
            <span className="-mt-2 text-xs text-white/50">{theme.year}</span>
          </button>
        )
      })}
    </div>
  )
}
