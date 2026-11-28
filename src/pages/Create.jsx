import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SiteButton from '../components/site/SiteButton.jsx'
import SiteLayout from '../components/site/SiteLayout.jsx'
import ThemePicker from '../components/site/ThemePicker.jsx'
import BossImagePicker from '../components/site/BossImagePicker.jsx'
import BossImage from '../components/BossImage.jsx'
import { IMAGE_CREDIT } from '../lib/bossCatalog.js'
import { FINAL_INDEX, emptyProject, encodeProject, validateProject } from '../lib/project.js'

export default function Create() {
  const navigate = useNavigate()
  const [project, setProject] = useState(emptyProject)
  const [errors, setErrors] = useState([])
  const [pickingFor, setPickingFor] = useState(null)

  const updateBoss = (index, field, value) =>
    setProject((p) => ({ ...p, bosses: p.bosses.map((b, i) => (i === index ? { ...b, [field]: value } : b)) }))

  // Picking a catalog boss also fills an empty name.
  const pickImage = ({ image, name }) => {
    setProject((p) => ({
      ...p,
      bosses: p.bosses.map((b, i) =>
        i === pickingFor ? { ...b, image, name: name && !b.name.trim() ? name : b.name } : b,
      ),
    }))
    setPickingFor(null)
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validateProject(project)
    setErrors(errs)
    if (errs.length === 0) navigate(`/select?p=${encodeProject(project)}`)
  }

  return (
    <SiteLayout>
      <h1 className="site-text-shadow mt-6 mb-8 text-4xl font-light">Créer un Select Stage</h1>

      <form onSubmit={submit} className="glass mx-auto flex w-full max-w-3xl flex-col gap-6 p-6 text-left">
        <label className="flex flex-col text-sm text-white/70">
          Titre du projet
          <input
            className="site-input text-base"
            value={project.title}
            onChange={(e) => setProject((p) => ({ ...p, title: e.target.value }))}
            placeholder="Mon Mega Man 11½"
          />
        </label>

        <div className="flex flex-col gap-3">
          <p className="text-sm tracking-wide text-white/70 uppercase">Fond du Select Stage</p>
          <ThemePicker value={project.theme} onChange={(theme) => setProject((p) => ({ ...p, theme }))} />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm tracking-wide text-white/70 uppercase">Boss</p>
          <p className="-mt-2 text-xs text-white/50">Cliquez sur une image pour choisir un Robot Master de Mega Man Maker ou une image .png / .gif.</p>
          {project.bosses.map((boss, i) => (
            <fieldset key={i} className="grid grid-cols-[2rem_auto_1fr_9rem] items-center gap-4">
              <legend className="sr-only">Boss {i + 1}</legend>
              <span className="text-right text-sm text-white/60">{i === FINAL_INDEX ? '★' : i + 1}</span>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setPickingFor(i)}
                  title="Choisir l’image"
                  aria-label={`Image boss ${i + 1}`}
                  className="z-depth-1 block size-14 bg-black/60 p-1 transition hover:brightness-125"
                >
                  <BossImage boss={boss} className="size-full" />
                </button>
                {!boss.image && (
                  <input
                    type="color"
                    aria-label={`Couleur boss ${i + 1} (portrait par défaut)`}
                    title="Couleur du portrait par défaut"
                    value={boss.color}
                    onChange={(e) => updateBoss(i, 'color', e.target.value)}
                    className="absolute -right-2 -bottom-2 size-5 cursor-pointer border-0 bg-transparent p-0"
                  />
                )}
              </div>
              <input
                className="site-input"
                aria-label={`Nom boss ${i + 1}`}
                placeholder={i === FINAL_INDEX ? 'Boss final (centre)' : `Nom du boss ${i + 1}`}
                value={boss.name}
                onChange={(e) => updateBoss(i, 'name', e.target.value)}
              />
              <input
                className="site-input"
                aria-label={`ID level boss ${i + 1}`}
                placeholder="ID du level"
                inputMode="numeric"
                value={boss.levelId}
                onChange={(e) => updateBoss(i, 'levelId', e.target.value)}
              />
            </fieldset>
          ))}
        </div>

        {errors.length > 0 && (
          <ul className="list-inside list-disc text-sm text-mmm-orange">
            {errors.map((e) => <li key={e}>{e}</li>)}
          </ul>
        )}

        <div className="flex justify-between gap-2">
          <SiteButton color="flat" onClick={() => navigate('/')}>Retour</SiteButton>
          <SiteButton type="submit">Lancer le Select Stage</SiteButton>
        </div>
        <p className="text-xs text-white/40">{IMAGE_CREDIT}</p>
      </form>

      {pickingFor !== null && (
        <BossImagePicker boss={project.bosses[pickingFor]} onPick={pickImage} onClose={() => setPickingFor(null)} />
      )}
    </SiteLayout>
  )
}
