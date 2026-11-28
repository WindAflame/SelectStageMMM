import { useState } from 'react'
import { getBossPortrait, getMockPortrait } from '../lib/resources.js'

/**
 * Boss picture (png/gif). Small images (sprites) are scaled with crisp pixels, large artwork
 * smoothly. Falls back to the generated mock portrait if the image cannot be loaded.
 */
export default function BossImage({ boss, className = '' }) {
  const src = getBossPortrait(boss)
  const [failedSrc, setFailedSrc] = useState(null)
  const [pixelated, setPixelated] = useState(!boss.image)
  const failed = failedSrc === src

  return (
    <img
      src={failed ? getMockPortrait(boss) : src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      onLoad={(e) => setPixelated(failed || !boss.image || e.currentTarget.naturalWidth < 128)}
      className={`object-contain ${pixelated ? 'image-pixelated' : ''} ${className}`}
    />
  )
}
