import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'

/** true si el usuario pidió reducir el movimiento. */
export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Se activa una sola vez cuando el elemento entra en pantalla. */
export function useInView<T extends Element>(ref: RefObject<T | null>, margin = '0px 0px -12% 0px') {
  // Con movimiento reducido (o sin IntersectionObserver) se muestra desde el principio.
  const [visible, setVisible] = useState(() => prefersReducedMotion() || typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    const el = ref.current
    if (!el || visible) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: margin, threshold: 0.01 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin, visible])
  return visible
}

/**
 * Escribe en el elemento la variable CSS --p (0 → 1) según cuánto ha recorrido
 * la pantalla: 0 cuando su borde superior toca el fondo de la ventana y 1 cuando
 * su borde inferior sale por arriba. Sin re-render: va directo al estilo.
 * Con `sticky`, el 0→1 cubre solo el tramo en que el hijo pegajoso está fijo.
 */
export function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>, sticky = false) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.style.setProperty('--p', sticky ? '1' : '0.5')
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      let p: number
      if (sticky) {
        const total = r.height - vh
        p = total > 0 ? -r.top / total : 0
      } else {
        p = (vh - r.top) / (vh + r.height)
      }
      p = Math.min(1, Math.max(0, p))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref, sticky])
}

/**
 * Montaje con animación de entrada y salida: `mounted` sigue en true mientras
 * dura la salida y `shown` cambia un fotograma después para que la transición CSS arranque.
 */
export function usePresence(open: boolean, exitMs = 450) {
  const [mounted, setMounted] = useState(open)
  const [shown, setShown] = useState(false)
  if (open && !mounted) setMounted(true)
  useEffect(() => {
    let inner = 0
    if (open) {
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setShown(true))
      })
      return () => {
        cancelAnimationFrame(outer)
        cancelAnimationFrame(inner)
      }
    }
    const hide = requestAnimationFrame(() => setShown(false))
    const t = window.setTimeout(() => setMounted(false), exitMs)
    return () => {
      cancelAnimationFrame(hide)
      window.clearTimeout(t)
    }
  }, [open, exitMs])
  return { mounted, shown }
}
