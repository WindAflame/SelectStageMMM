import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import PixelButton from '../components/PixelButton.jsx'
import { FINAL_INDEX, emptyProject, encodeProject, validateProject } from '../lib/project.js'

export default function Create() {
  const navigate = useNavigate()
  const [project, setProject] = useState(emptyProject)
  const [errors, setErrors] = useState([])

  const updateBoss = (index, field, value) =>
    setProject((p) => ({ ...p, bosses: p.bosses.map((b, i) => (i === index ? { ...b, [field]: value } : b)) }))

  const submit = (e) => {
    e.preventDefault()
    const errs = validateProject(project)
    setErrors(errs)
    if (errs.length === 0) navigate(`/select?p=${encodeProject(project)}`)
  }

  return (
    <div className="stage-bg flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <PixelButton variant="ghost" onClick={() => navigate('/')}>← Retour</PixelButton>
          <h1 className="font-pixel text-sm text-mm-yellow sm:text-lg">Créer</h1>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4 bg-black/60 p-5">
          <label className="flex flex-col gap-1 text-sm">
            Titre du projet
            <input
              className="border-2 border-mm-cyan bg-black px-3 py-2"
              value={project.title}
              onChange={(e) => setProject((p) => ({ ...p, title: e.target.value }))}
              placeholder="Mon Mega Man 11½"
            />
          </label>

          {project.bosses.map((boss, i) => (
            <fieldset key={i} className="grid grid-cols-[auto_1fr_10rem] items-center gap-3">
              <legend className="sr-only">Boss {i + 1}</legend>
              <input
                type="color"
                aria-label={`Couleur boss ${i + 1}`}
                value={boss.color}
                onChange={(e) => updateBoss(i, 'color', e.target.value)}
                className="h-10 w-10 cursor-pointer border-2 border-black bg-transparent"
              />
              <input
                className="border-2 border-mm-cyan/60 bg-black px-3 py-2 text-sm"
                aria-label={`Nom boss ${i + 1}`}
                placeholder={i === FINAL_INDEX ? 'Boss final (centre)' : `Boss ${i + 1}`}
                value={boss.name}
                onChange={(e) => updateBoss(i, 'name', e.target.value)}
              />
              <input
                className="border-2 border-mm-cyan/60 bg-black px-3 py-2 text-sm"
                aria-label={`ID level boss ${i + 1}`}
                placeholder="ID du level"
                inputMode="numeric"
                value={boss.levelId}
                onChange={(e) => updateBoss(i, 'levelId', e.target.value)}
              />
            </fieldset>
          ))}

          {errors.length > 0 && (
            <ul className="list-inside list-disc text-xs text-mm-red">
              {errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}

          <PixelButton type="submit" className="self-end">Lancer le Select Stage</PixelButton>
        </form>
      </main>
      <Footer />
    </div>
  )
}
