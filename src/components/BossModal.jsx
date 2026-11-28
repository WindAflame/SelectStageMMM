import { useState } from 'react'
import Modal from './Modal.jsx'
import PixelButton from './PixelButton.jsx'
import BossImage from './BossImage.jsx'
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
        <BossImage boss={boss} className="pixel-frame size-28 bg-black p-1" />
        <div className="text-center">
          <p className="text-xs text-white/60">Level ID</p>
          <p className="font-pixel mt-1 text-lg text-mm-cyan select-all">{boss.levelId}</p>
        </div>
        <PixelButton onClick={openMMM} className="w-full">Open in MMM</PixelButton>
        {copied !== null && (
          <p className="text-center text-xs text-white/70">
            {copied ? 'ID copied to clipboard.' : 'Could not copy, write down the ID above.'} In Mega Man Maker,
            search for the level by its ID.
          </p>
        )}
        <div className="mt-2 grid w-full grid-cols-2 gap-3">
          <PixelButton variant="danger" onClick={onLost}>Lost</PixelButton>
          <PixelButton variant="success" onClick={onWon}>Cleared</PixelButton>
        </div>
      </div>
    </Modal>
  )
}
