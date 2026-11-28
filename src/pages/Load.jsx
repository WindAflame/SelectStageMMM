import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import PixelButton from '../components/PixelButton.jsx'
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
    <div className="stage-bg flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-6 px-4 py-8">
        <div className="flex items-center justify-between gap-4">
          <PixelButton variant="ghost" onClick={() => navigate('/')}>← Retour</PixelButton>
          <h1 className="font-pixel text-sm text-mm-yellow sm:text-lg">Charger</h1>
        </div>
        <div className="flex flex-col gap-4 bg-black/60 p-5">
          <label className="flex flex-col gap-2 text-sm">
            Lien ou code du projet
            <textarea
              rows={4}
              className="border-2 border-mm-cyan bg-black px-3 py-2 font-mono text-xs"
              value={input}
              onChange={(e) => { setInput(e.target.value); setError('') }}
            />
          </label>
          {error && <p className="text-xs text-mm-red">{error}</p>}
          <div className="flex flex-wrap justify-between gap-3">
            <PixelButton variant="ghost" onClick={() => navigate(`/select?p=${encodeProject(DEMO_PROJECT)}`)}>
              Projet démo
            </PixelButton>
            <PixelButton onClick={load} disabled={!input.trim()}>Charger</PixelButton>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
