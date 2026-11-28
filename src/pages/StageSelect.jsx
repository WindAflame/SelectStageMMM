import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import BossModal from '../components/BossModal.jsx'
import BossTile from '../components/BossTile.jsx'
import Modal from '../components/Modal.jsx'
import { PasswordDisplayModal, PasswordInputModal } from '../components/PasswordModals.jsx'
import PixelButton from '../components/PixelButton.jsx'
import { ALL_DEFEATED, encodePassword, projectSeed } from '../lib/password.js'
import { FINAL_INDEX, decodeProject } from '../lib/project.js'
import { stageThemeStyle } from '../lib/resources.js'
import { IMAGE_CREDIT } from '../lib/bossCatalog.js'

// 3x3 layout: robot masters around, final boss (index 8) in the center.
const GRID_ORDER = [0, 1, 2, 3, FINAL_INDEX, 4, 5, 6, 7]

const popcount = (n) => n.toString(2).split('1').length - 1

export default function StageSelect() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const project = useMemo(() => decodeProject(params.get('p') ?? ''), [params])
  const seed = useMemo(() => (project ? projectSeed(project) : 0), [project])

  const [mask, setMask] = useState(0)
  const [finalDefeated, setFinalDefeated] = useState(false)
  // modal: null | { type: 'boss', index } | { type: 'password' } | { type: 'enterPassword' } | { type: 'victory' } | { type: 'shared' }
  const [modal, setModal] = useState(null)

  if (!project) {
    return (
      <div className="stage-bg flex min-h-screen flex-col items-center justify-center gap-6 p-4 text-center">
        <p className="font-pixel text-sm text-mm-red">Projet introuvable ou invalide.</p>
        <PixelButton onClick={() => navigate('/')}>← Retour</PixelButton>
      </div>
    )
  }

  const finalUnlocked = mask === ALL_DEFEATED
  const close = () => setModal(null)

  const handleWon = (index) => {
    if (index === FINAL_INDEX) {
      setFinalDefeated(true)
      setModal({ type: 'victory' })
    } else {
      setMask((m) => m | (1 << index))
      setModal({ type: 'password' })
    }
  }

  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href) } catch { /* ignore */ }
    setModal({ type: 'shared' })
  }

  return (
    <div className="flex min-h-screen flex-col" style={stageThemeStyle(project.theme)}>
      <header className="flex flex-wrap items-center justify-between gap-3 p-4">
        <PixelButton variant="ghost" onClick={() => navigate('/')}>← Retour</PixelButton>
        <div className="flex flex-wrap gap-3">
          <PixelButton variant="ghost" onClick={share}>Partager</PixelButton>
          <PixelButton onClick={() => setModal({ type: 'enterPassword' })}>Password</PixelButton>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 pb-10">
        <div className="text-center">
          <h1 className="font-pixel text-lg text-mm-yellow drop-shadow-[3px_3px_0_#000] sm:text-2xl">STAGE SELECT</h1>
          {project.title && <p className="font-pixel mt-3 text-[10px] text-mm-cyan">{project.title}</p>}
        </div>

        <div className="grid w-full max-w-xl grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-12">
          {GRID_ORDER.map((index) => {
            const isFinal = index === FINAL_INDEX
            return (
              <BossTile
                key={index}
                boss={project.bosses[index]}
                locked={isFinal && !finalUnlocked}
                defeated={isFinal ? finalDefeated : Boolean(mask & (1 << index))}
                onClick={() => setModal({ type: 'boss', index })}
              />
            )
          })}
        </div>

        <p className="font-pixel text-[10px] text-white/70">{popcount(mask)}/8 boss battus</p>
      </main>

      {project.bosses.some((b) => b.image) && (
        <p className="pb-3 text-center text-[10px] text-white/40">{IMAGE_CREDIT}</p>
      )}

      {modal?.type === 'boss' && (
        <BossModal
          boss={project.bosses[modal.index]}
          onCancel={close}
          onLost={close}
          onWon={() => handleWon(modal.index)}
        />
      )}
      {modal?.type === 'password' && (
        <PasswordDisplayModal lit={encodePassword(mask, seed)} defeatedCount={popcount(mask)} onClose={close} />
      )}
      {modal?.type === 'enterPassword' && (
        <PasswordInputModal
          seed={seed}
          onClose={close}
          onLoad={(m) => { setMask(m); setFinalDefeated(false); close() }}
        />
      )}
      {modal?.type === 'victory' && (
        <Modal title="FÉLICITATIONS !" onClose={close}>
          <p className="mb-5 text-center text-sm">
            Vous avez vaincu {project.bosses[FINAL_INDEX].name} et terminé « {project.title || 'ce projet'} » !
          </p>
          <PixelButton onClick={close} className="w-full">Continuer</PixelButton>
        </Modal>
      )}
      {modal?.type === 'shared' && (
        <Modal title="PARTAGER" onClose={close}>
          <p className="mb-3 text-center text-xs text-white/70">Lien copié (sans la progression) :</p>
          <p className="mb-5 break-all bg-black p-2 font-mono text-[10px]">{window.location.href}</p>
          <PixelButton onClick={close} className="w-full">OK</PixelButton>
        </Modal>
      )}
    </div>
  )
}
