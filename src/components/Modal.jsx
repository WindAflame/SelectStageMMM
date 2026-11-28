import { useEffect } from 'react'

/** Simple modal. `onClose` is optional: omit it to force the user to pick an action. */
export default function Modal({ title, children, onClose }) {
  useEffect(() => {
    if (!onClose) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="pixel-frame w-full max-w-md bg-mm-navy p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-pixel mb-5 text-center text-sm text-mm-yellow">{title}</h2>
        {children}
      </div>
    </div>
  )
}
