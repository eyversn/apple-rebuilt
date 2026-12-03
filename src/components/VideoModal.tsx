import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { usePresence } from '../lib/hooks'
import './VideoModal.css'

type Props = { isOpen: boolean; onClose: () => void; videoSrc: string; poster?: string }

/** Vídeo a pantalla completa que crece desde el centro y se cierra con Esc. */
export default function VideoModal({ isOpen, onClose, videoSrc, poster }: Props) {
  const { mounted, shown } = usePresence(isOpen)

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  if (!mounted) return null

  return createPortal(
    <div className={`vmodal ${shown ? 'is-shown' : ''}`} onClick={onClose} role="dialog" aria-modal="true" aria-label="Vídeo">
      <div className="vmodal__frame" onClick={(e) => e.stopPropagation()}>
        <video src={videoSrc} poster={poster} controls autoPlay playsInline className="vmodal__video" />
      </div>
      <button className="vmodal__close" onClick={onClose} aria-label="Cerrar">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="m5.5 5.5 9 9m0-9-9 9" />
        </svg>
      </button>
    </div>,
    document.body,
  )
}
