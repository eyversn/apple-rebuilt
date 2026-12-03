import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { prefersReducedMotion, useInView, useScrollProgress } from './hooks'

type RevealProps = {
  as?: ElementType
  children?: ReactNode
  className?: string
  style?: CSSProperties
  /** fade: solo opacidad; el resto, el build-in de apple.com (sube 30px) */
  variant?: 'up' | 'fade' | 'scale' | 'blur' | 'left' | 'right'
  delay?: number
  /** Los hijos .stagger-item salen cada 80ms, como en apple.com; el valor ya no cambia el ritmo */
  stagger?: number
  [key: string]: unknown
}

/** Aparición suave al entrar en pantalla (transform + opacity, solo GPU). */
export function Reveal({ as: Tag = 'div', children, className = '', style, variant = 'up', delay = 0, stagger, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref)
  const vars = { ...style, '--reveal-delay': `${delay}ms`, ...(stagger ? { '--stagger': `${stagger}ms` } : {}) } as CSSProperties
  return (
    <Tag ref={ref} className={`reveal reveal--${variant}${visible ? ' is-visible' : ''} ${className}`.trim()} style={vars} {...rest}>
      {children}
    </Tag>
  )
}

type SceneProps = {
  as?: ElementType
  children?: ReactNode
  className?: string
  style?: CSSProperties
  sticky?: boolean
  [key: string]: unknown
}

/** Contenedor que expone --p para animar con CSS ligado al scroll. */
export function Scene({ as: Tag = 'section', children, className = '', style, sticky = false, ...rest }: SceneProps) {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref, sticky)
  return (
    <Tag ref={ref} className={`scene ${className}`.trim()} style={style} {...rest}>
      {children}
    </Tag>
  )
}

/** Número que cuenta hasta su valor al entrar en pantalla. */
export function CountUp({ to, decimals = 0, prefix = '', suffix = '', duration = 1400 }: { to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref)
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : 0))
  useEffect(() => {
    if (!visible || prefersReducedMotion()) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(to * (1 - Math.pow(1 - t, 3)))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, to, duration])
  return (
    <span ref={ref}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}
