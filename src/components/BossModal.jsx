import { useState } from 'react'
import Modal from './Modal.jsx'
import PixelButton from './PixelButton.jsx'
import { getBossPortrait } from '../lib/resources.js'
import { copyLevelId, levelUrl } from '../lib/mmm.js'

export default function BossModal({ boss, onLost, onWon, onCancel }) {
  const [copied, setCopied] = useState(null)

  const openMMM = async () => {
    setCopied(await copyLevelId(boss.levelId))
    window.open(levelUrl(boss.levelId), '_blank', 'noopener')
  }

  return (
    <Modal title={boss.name.toUpperCase()} onClose={onCancel}>
      <div className="flex flex-col items-center gap-5">
        <img src={getBossPortrait(boss)} alt="" className="image-pixelated pixel-frame size-24" />
        <div className="text-center">
          <p className="text-xs text-white/60">ID du level</p>
          <p className="font-pixel mt-1 text-lg text-mm-cyan select-all">{boss.levelId}</p>
        </div>
        <PixelButton onClick={openMMM} className="w-full">Ouvrir dans MMM</PixelButton>
        {copied !== null && (
          <p className="text-center text-xs text-white/70">
            {copied ? 'ID copié dans le presse-papier.' : 'Copie impossible, notez l’ID ci-dessus.'} Dans Mega Man Maker,
            recherchez le level par son ID.
          </p>
        )}
        <div className="mt-2 grid w-full grid-cols-2 gap-3">
          <PixelButton variant="danger" onClick={onLost}>Perdu</PixelButton>
          <PixelButton variant="success" onClick={onWon}>Réussi</PixelButton>
        </div>
      </div>
    </Modal>
  )
}
