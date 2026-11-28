import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SiteButton from '../components/site/SiteButton.jsx'
import SiteLayout from '../components/site/SiteLayout.jsx'
import { DEMO_PROJECT, decodeProject, encodeProject, extractProjectCode } from '../lib/project.js'

export default function Load() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const load = () => {
    const code = extractProjectCode(input)
    if (!decodeProject(code)) return setError('Code ou lien de projet invalide.')
    navigate(`/select?p=${code}`)
  }

  return (
    <SiteLayout>
      <h1 className="site-text-shadow mt-6 mb-8 text-4xl font-light">Charger un projet</h1>

      <div className="glass mx-auto flex w-full max-w-xl flex-col gap-6 p-6 text-left">
        <label className="flex flex-col text-sm text-white/70">
          Lien ou code du projet
          <textarea
            rows={3}
            className="site-input resize-none font-mono text-xs"
            value={input}
            onChange={(e) => { setInput(e.target.value); setError('') }}
            placeholder="https://…/select?p=…"
          />
        </label>
        {error && <p className="text-sm text-mmm-orange">{error}</p>}
        <div className="flex flex-wrap justify-between gap-2">
          <SiteButton color="flat" onClick={() => navigate('/')}>Retour</SiteButton>
          <div className="flex flex-wrap gap-2">
            <SiteButton color="orange" onClick={() => navigate(`/select?p=${encodeProject(DEMO_PROJECT)}`)}>
              Projet démo
            </SiteButton>
            <SiteButton onClick={load} disabled={!input.trim()}>Charger</SiteButton>
          </div>
        </div>
      </div>
    </SiteLayout>
  )
}
