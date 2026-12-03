import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { prefersReducedMotion, usePresence } from '../lib/hooks'
import { Reveal, Scene } from '../lib/motion'
import './kit.css'

/* ------------------------------------------------------------------ */
/* Botones y enlaces                                                    */
/* ------------------------------------------------------------------ */
export type Cta = { label: string; kind?: 'primary' | 'secondary' | 'link' | 'dark'; href?: string; to?: string; onClick?: () => void; small?: boolean }

export function CtaButton({ label, kind = 'primary', href = '#', to, onClick, small }: Cta) {
  const cls = kind === 'link' ? 'tlink' : `btn btn--${kind}${small ? ' btn--sm' : ''}`
  const handle = onClick
    ? (e: React.MouseEvent) => {
        e.preventDefault()
        onClick()
      }
    : undefined
  if (to) {
    return (
      <Link to={to} className={cls} onClick={handle}>
        {label}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} onClick={handle ?? ((e) => href === '#' && e.preventDefault())}>
      {label}
    </a>
  )
}

export function CtaRow({ ctas, className = '' }: { ctas?: Cta[]; className?: string }) {
  if (!ctas?.length) return null
  return (
    <div className={`cta-row ${className}`}>
      {ctas.map((c) => (
        <CtaButton key={c.label} {...c} />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Héroe y mosaicos de la portada                                      */
/* ------------------------------------------------------------------ */
type HeroProps = {
  title?: ReactNode
  logo?: string
  logoAlt?: string
  headline?: ReactNode
  sub?: ReactNode
  note?: ReactNode
  ctas?: Cta[]
  img?: string
  imgAlt?: string
  media?: ReactNode
  theme?: 'light' | 'gray' | 'dark' | 'black'
  className?: string
  style?: CSSProperties
  /** zoom: la imagen se acerca al hacer scroll; rise: sube despacio */
  effect?: 'zoom' | 'rise' | 'none'
}

export function Hero({ title, logo, logoAlt = '', headline, sub, note, ctas, img, imgAlt = '', media, theme = 'gray', className = '', style, effect = 'rise' }: HeroProps) {
  const dark = theme === 'dark' || theme === 'black'
  return (
    <Scene className={`hero hero--${theme} hero--fx-${effect} ${dark ? 'on-dark' : ''} ${className}`} style={style}>
      <Reveal className="hero__copy" stagger={90}>
        {logo ? <img className="hero__logo stagger-item" src={logo} alt={logoAlt} /> : <h2 className="hero__title t-hero stagger-item">{title}</h2>}
        {headline && <p className="hero__headline t-sub stagger-item">{headline}</p>}
        {sub && <p className="hero__sub stagger-item">{sub}</p>}
        {note && <p className="hero__note stagger-item">{note}</p>}
        {ctas && <CtaRow ctas={ctas} className="stagger-item" />}
      </Reveal>
      {(img || media) && (
        <Reveal className="hero__media" variant="scale" delay={150}>
          {media ?? <img src={img} alt={imgAlt} loading="lazy" />}
        </Reveal>
      )}
    </Scene>
  )
}

type TileProps = Omit<HeroProps, 'effect'> & { bg?: string }

export function Tile({ title, logo, logoAlt = '', headline, sub, note, ctas, img, imgAlt = '', media, theme = 'gray', className = '', bg, style }: TileProps) {
  const dark = theme === 'dark' || theme === 'black'
  return (
    <Reveal as="article" className={`tile tile--${theme} ${dark ? 'on-dark' : ''} ${className}`} variant="up" style={{ ...style, ...(bg ? { background: bg } : {}) }}>
      <div className="tile__copy">
        {logo ? <img className="tile__logo" src={logo} alt={logoAlt} /> : title && <h3 className="tile__title">{title}</h3>}
        {headline && <p className="tile__headline">{headline}</p>}
        {sub && <p className="tile__sub">{sub}</p>}
        {note && <p className="tile__note">{note}</p>}
        {ctas && <CtaRow ctas={ctas.map((c) => ({ ...c, small: true }))} />}
      </div>
      <div className="tile__media">{media ?? (img && <img src={img} alt={imgAlt} loading="lazy" />)}</div>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/* Barra de capítulos (iconos de productos bajo el menú)               */
/* ------------------------------------------------------------------ */
export type Chapter = { label: string; icon: string; isNew?: boolean; to?: string }

export function ChapterNav({ items, dark = false }: { items: Chapter[]; dark?: boolean }) {
  return (
    <nav className={`chapternav ${dark ? 'chapternav--dark on-dark' : ''}`} aria-label="Productos">
      <Reveal as="ul" className="chapternav__list" stagger={45} variant="fade">
        {items.map((c) => (
          <li className="chapternav__item stagger-item" key={c.label}>
            <Link to={c.to ?? '#'} onClick={(e) => !c.to && e.preventDefault()}>
              <span className="chapternav__icon">
                <img src={c.icon} alt="" />
              </span>
              <span className="chapternav__label">{c.label}</span>
              {c.isNew && <span className="new-label">New</span>}
            </Link>
          </li>
        ))}
      </Reveal>
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* Cabecera de sección                                                  */
/* ------------------------------------------------------------------ */
export function SectionHead({ title, link, className = '' }: { title: ReactNode; link?: Cta; className?: string }) {
  return (
    <Reveal className={`section-head ${className}`}>
      <h2 className="t-headline">{title}</h2>
      {link && <CtaButton {...link} kind="link" />}
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/* Carrusel con scroll-snap, flechas, puntos y reproducción automática  */
/* ------------------------------------------------------------------ */
type CarouselProps = {
  children: ReactNode[]
  className?: string
  /** Muestra puntos de paginación */
  dots?: boolean
  /** Avance automático cada N ms (se detiene con hover, foco o el botón de pausa) */
  autoplay?: number
  /** Flechas laterales */
  paddles?: boolean
  /** Centra la tarjeta activa (estilo Apple TV) */
  center?: boolean
  label?: string
}

export function Carousel({ children, className = '', dots = false, autoplay, paddles = true, center = false, label = 'Galería' }: CarouselProps) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const [playing, setPlaying] = useState(Boolean(autoplay) && !prefersReducedMotion())
  const hovering = useRef(false)
  const count = children.length

  const items = () => Array.from(track.current?.children ?? []) as HTMLElement[]

  const padLeft = () => parseFloat(getComputedStyle(track.current!).scrollPaddingLeft) || 0

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    const ref = center ? el.scrollLeft + el.clientWidth / 2 : el.scrollLeft + padLeft()
    let best = 0
    let bestDist = Infinity
    items().forEach((it, i) => {
      const pos = center ? it.offsetLeft + it.offsetWidth / 2 : it.offsetLeft
      const d = Math.abs(pos - ref)
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    })
    setActive(best)
    setAtStart(el.scrollLeft < 8)
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8)
  }, [center])

  const goTo = useCallback(
    (i: number) => {
      const el = track.current
      const it = items()[(i + count) % count]
      if (!el || !it) return
      const left = center ? it.offsetLeft - (el.clientWidth - it.offsetWidth) / 2 : it.offsetLeft - padLeft()
      el.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    },
    [center, count],
  )

  useEffect(() => {
    const el = track.current
    if (!el) return
    let raf = requestAnimationFrame(measure)
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [measure])

  // Arranque centrado en la primera tarjeta
  useEffect(() => {
    if (center) requestAnimationFrame(() => goTo(0))
  }, [center, goTo])

  useEffect(() => {
    if (!autoplay || !playing) return
    const id = window.setInterval(() => {
      if (!hovering.current && document.visibilityState === 'visible') goTo(active + 1)
    }, autoplay)
    return () => window.clearInterval(id)
  }, [autoplay, playing, active, goTo])

  return (
    <div
      className={`carousel ${center ? 'carousel--center' : ''} ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      onFocusCapture={() => (hovering.current = true)}
      onBlurCapture={() => (hovering.current = false)}
    >
      <div className="carousel__track" ref={track}>
        {children.map((child, i) => (
          <div className={`carousel__item ${i === active ? 'is-active' : ''}`} key={i} aria-hidden={center && i !== active ? true : undefined}>
            {child}
          </div>
        ))}
      </div>
      {paddles && (
        <div className="carousel__paddles">
          <button className="paddle paddle--prev" aria-label="Anterior" disabled={!center && atStart} onClick={() => goTo(active - 1)}>
            <svg viewBox="0 0 36 36" aria-hidden="true">
              <path d="M21.6 11.4 15 18l6.6 6.6" />
            </svg>
          </button>
          <button className="paddle paddle--next" aria-label="Siguiente" disabled={!center && atEnd} onClick={() => goTo(active + 1)}>
            <svg viewBox="0 0 36 36" aria-hidden="true">
              <path d="M14.4 11.4 21 18l-6.6 6.6" />
            </svg>
          </button>
        </div>
      )}
      {(dots || autoplay) && (
        <div className="carousel__controls">
          {dots && (
            <div className="carousel__dots" role="tablist">
              {children.map((_, i) => (
                <button key={i} role="tab" aria-selected={i === active} aria-label={`Elemento ${i + 1}`} className={`dot ${i === active ? 'is-active' : ''}`} onClick={() => goTo(i)}>
                  {i === active && playing && autoplay ? <span className="dot__fill" style={{ animationDuration: `${autoplay}ms` }} key={active} /> : null}
                </button>
              ))}
            </div>
          )}
          {autoplay && (
            <button className="carousel__play" aria-label={playing ? 'Pausar' : 'Reproducir'} onClick={() => setPlaying((p) => !p)}>
              {playing ? (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <rect x="4" y="3" width="2.6" height="10" rx="1" />
                  <rect x="9.4" y="3" width="2.6" height="10" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M5 3.2v9.6c0 .5.5.8 1 .5l7.6-4.8a.6.6 0 0 0 0-1L6 2.7c-.5-.3-1 0-1 .5Z" />
                </svg>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Tarjeta de galería (imagen con texto encima, estilo "Get to know")  */
/* ------------------------------------------------------------------ */
export function MediaCard({ img, eyebrow, title, dark = true, className = '', children, style, onOpen }: { img?: string; eyebrow?: ReactNode; title?: ReactNode; dark?: boolean; className?: string; children?: ReactNode; style?: CSSProperties; onOpen?: () => void }) {
  return (
    <article
      className={`mcard ${dark ? 'on-dark mcard--dark' : 'mcard--light'} ${onOpen ? 'mcard--action' : ''} ${className}`}
      style={style}
      onClick={onOpen}
      onKeyDown={onOpen ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen()) : undefined}
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
    >
      {img && <img className="mcard__img" src={img} alt="" loading="lazy" />}
      <div className="mcard__copy">
        {eyebrow && <p className="mcard__eyebrow">{eyebrow}</p>}
        {title && <h3 className="mcard__title">{title}</h3>}
        {children}
      </div>
      <span className="mcard__plus" aria-hidden="true">
        <svg viewBox="0 0 36 36">
          <path d="M18 11v14M11 18h14" />
        </svg>
      </span>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/* Ventana de detalle (se abre desde las tarjetas "+")                  */
/* ------------------------------------------------------------------ */
export type ModalBlock = { text: ReactNode; img?: string }
export type ModalContent = { eyebrow?: string; title: ReactNode; blocks: ModalBlock[] }

export function DetailModal({ content, onClose }: { content: ModalContent | null; onClose: () => void }) {
  // Se guarda el último contenido para poder animar la salida después de cerrar.
  const [current, setCurrent] = useState<ModalContent | null>(content)
  if (content && content !== current) setCurrent(content)
  const { mounted, shown } = usePresence(Boolean(content))

  useEffect(() => {
    if (!content) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [content, onClose])

  if (!mounted || !current) return null
  return createPortal(
    <div className={`dmodal ${shown ? 'is-shown' : ''}`} onClick={onClose} role="dialog" aria-modal="true" aria-label={typeof current.title === 'string' ? current.title : 'Detalle'}>
      <div className="dmodal__sheet" onClick={(e) => e.stopPropagation()}>
        <button className="dmodal__close" onClick={onClose} aria-label="Cerrar">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m5.5 5.5 9 9m0-9-9 9" />
          </svg>
        </button>
        {current.eyebrow && <p className="dmodal__eyebrow">{current.eyebrow}</p>}
        <h2 className="dmodal__title">{current.title}</h2>
        {current.blocks.map((b, i) => (
          <div className="dmodal__block" key={i} style={{ '--i': i } as CSSProperties}>
            <p>{b.text}</p>
            {b.img && <img src={b.img} alt="" loading="lazy" />}
          </div>
        ))}
      </div>
    </div>,
    document.body,
  )
}

/* ------------------------------------------------------------------ */
/* Notas al pie                                                         */
/* ------------------------------------------------------------------ */
export function Footnotes({ items }: { items: ReactNode[] }) {
  return (
    <section className="footnotes">
      <ol>
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ol>
    </section>
  )
}

/** Logo de Apple en línea, para insignias como " Music" o " TV". */
export function AppleGlyph({ size = 14 }: { size?: number }) {
  return (
    <svg viewBox="0 0 814 1000" width={size * 0.82} height={size} aria-hidden="true" style={{ display: 'inline-block', verticalAlign: '-0.08em', fill: 'currentColor' }}>
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.3-81.3-105.9-207.7-105.9-328.5 0-193.1 125.4-295.6 249.1-295.6 65.7 0 120.4 43.1 161.6 43.1 39.5 0 101-45.4 175.8-45.4 28.4 0 130.6 2.6 197.9 99.8zm-234.4-184.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.4 32.4-56.1 83.6-56.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 136.5-71.3z" />
    </svg>
  )
}

/** Insignia de servicio: " Music", " TV", " Arcade"... */
export function ServiceMark({ name, size = 15 }: { name: string; size?: number }) {
  return (
    <span className="service-mark" style={{ fontSize: size }}>
      <AppleGlyph size={size} />
      {name}
    </span>
  )
}
