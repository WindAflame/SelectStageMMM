import { useState } from 'react'
import Modal from './Modal.jsx'
import PixelButton from './PixelButton.jsx'
import PasswordGrid from './PasswordGrid.jsx'
import { cellLabel, decodePassword } from '../lib/password.js'

export function PasswordDisplayModal({ lit, defeatedCount, onClose }) {
  const labels = [...lit].sort((a, b) => a - b).map(cellLabel).join(' ')
  return (
    <Modal title="PASSWORD" onClose={onClose}>
      <div className="flex flex-col items-center gap-4">
        <p className="text-center text-xs text-white/70">
          {defeatedCount}/8 boss battus. Notez ce password pour reprendre plus tard.
        </p>
        <PasswordGrid lit={lit} />
        <p className="font-pixel text-center text-[10px] text-mm-cyan">{labels}</p>
        <PixelButton onClick={onClose} className="w-full">Continuer</PixelButton>
      </div>
    </Modal>
  )
}

export function PasswordInputModal({ seed, onLoad, onClose }) {
  const [lit, setLit] = useState(() => new Set())
  const [error, setError] = useState('')

  const toggle = (i) => {
    setError('')
    setLit((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const submit = () => {
    const mask = decodePassword(lit, seed)
    if (mask === null) setError('Password invalide pour ce projet.')
    else onLoad(mask)
  }

  return (
    <Modal title="ENTRER PASSWORD" onClose={onClose}>
      <div className="flex flex-col items-center gap-4">
        <p className="text-center text-xs text-white/70">Cliquez sur les cases pour placer les points (9 points).</p>
        <PasswordGrid lit={lit} onToggle={toggle} />
        <p className="font-pixel h-4 text-[10px] text-mm-red">{error}</p>
        <div className="grid w-full grid-cols-2 gap-3">
          <PixelButton variant="ghost" onClick={onClose}>Annuler</PixelButton>
          <PixelButton onClick={submit} disabled={lit.size === 0}>Valider</PixelButton>
        </div>
      </div>
    </Modal>
  )
}
