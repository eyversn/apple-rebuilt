import { useCallback, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Carousel, ChapterNav, CtaButton, DetailModal, MediaCard, type Chapter, type Cta, type ModalContent } from './kit'
import { Reveal } from '../lib/motion'
import '../styles/product.css'

/* Bloques comunes de las páginas de producto. Cada página solo pasa sus datos. */

export function ProductHeader({ title, chapters, promo, dark = false, navFirst = false }: { title: string; chapters: Chapter[]; promo?: ReactNode; dark?: boolean; navFirst?: boolean }) {
  const nav = <ChapterNav items={chapters} dark={dark} />
  const bar = promo && <div className={`pp-promo ${dark ? 'pp-promo--dark' : ''}`}>{promo}</div>
  return (
    <>
      {navFirst ? nav : bar}
      {navFirst ? bar : null}
      <header className={`pp-head ${dark ? 'pp-head--dark' : ''}`}>
        <Reveal as="h1" className="pp-title" variant="left">
          {title}
        </Reveal>
      </header>
      {!navFirst && nav}
    </>
  )
}

export type LineupItem = { img: string; colors?: string[]; isNew?: boolean; name: string; desc: string; price?: string; ctas?: Cta[]; bg?: string }

export function Lineup({ title = 'Explore the lineup.', link, items, className = '', white = false }: { title?: string | null; link?: Cta; items: LineupItem[]; className?: string; white?: boolean }) {
  return (
    <section className={`family lineup ${white ? 'lineup--white' : ''} ${className}`}>
      {title !== null && (
        <Reveal className="pp-headrow">
          <h2 className="pp-h2">{title}</h2>
          {link && <CtaButton {...link} kind="link" />}
        </Reveal>
      )}
      <Reveal variant="fade">
        <Carousel label={title ?? 'Productos'}>
          {items.map((p) => (
            <article className="fcard fcard--tall" key={p.name}>
              <div className="fcard__img" style={p.bg ? { background: p.bg } : undefined}>
                <img src={p.img} alt={p.name} loading="lazy" />
              </div>
              <ul className="fcard__colors" aria-label="Colores">
                {(p.colors ?? []).map((c) => (
                  <li key={c} style={{ background: c }} />
                ))}
              </ul>
              <p className="new-label fcard__new">{p.isNew ? 'New' : ''}</p>
              <h3>{p.name}</h3>
              <p className="fcard__desc">{p.desc}</p>
              {p.price && <p className="fcard__price">{p.price}</p>}
              <div className="fcard__cta">
                {(p.ctas ?? [{ label: 'Learn more' }, { label: 'Buy', kind: 'link' }]).map((c, i) => (
                  <CtaButton key={c.label} {...c} kind={c.kind ?? (i === 0 ? 'primary' : 'link')} small={i === 0} />
                ))}
              </div>
            </article>
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}

export type WhyItem = { eyebrow: string; title: ReactNode; sub: ReactNode; img: string; imgFit?: 'contain' | 'cover' }

export function WhyBuy({ title, link, items, gray = true }: { title: ReactNode; link?: Cta; items: WhyItem[]; gray?: boolean }) {
  return (
    <section className={`why ${gray ? 'why--gray' : ''}`}>
      <Reveal className="pp-headrow">
        <h2 className="pp-h2 pp-h2--narrow">{title}</h2>
        {link && <CtaButton {...link} kind="link" />}
      </Reveal>
      <Reveal variant="fade">
        <Carousel label="Por qué comprar en Apple">
          {items.map((w) => (
            <article className="ycard" key={String(w.eyebrow)}>
              <p className="ycard__eyebrow">{w.eyebrow}</p>
              <h3>{w.title}</h3>
              <p className="ycard__sub">{w.sub}</p>
              <img src={w.img} alt="" loading="lazy" className={w.imgFit === 'cover' ? 'ycard__img--cover' : ''} />
              <span className="ycard__plus" aria-hidden="true">
                <svg viewBox="0 0 36 36">
                  <path d="M18 11v14M11 18h14" />
                </svg>
              </span>
            </article>
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}

export type KnowItem = { eyebrow: string; title: ReactNode; img: string; dark?: boolean; modal?: ModalContent['blocks'] }

export function GetToKnow({ title, items, dark = false }: { title: ReactNode; items: KnowItem[]; dark?: boolean }) {
  const [modal, setModal] = useState<ModalContent | null>(null)
  const close = useCallback(() => setModal(null), [])
  return (
    <section className={`discover ${dark ? 'discover--dark on-dark' : ''}`}>
      <Reveal as="h2" className="pp-h2">
        {title}
      </Reveal>
      <Reveal variant="fade">
        <Carousel label="Conoce">
          {items.map((d) => (
            <MediaCard
              key={String(d.eyebrow)}
              img={d.img}
              eyebrow={d.eyebrow}
              title={d.title}
              dark={d.dark ?? true}
              onOpen={d.modal ? () => setModal({ eyebrow: d.eyebrow, title: d.title, blocks: d.modal! }) : undefined}
            />
          ))}
        </Carousel>
      </Reveal>
      <DetailModal content={modal} onClose={close} />
    </section>
  )
}

export type EssentialItem = { title: string; sub: string; img: string; link?: Cta; isNew?: boolean; imgFirst?: boolean }

export function Essentials({ title, items, link }: { title: string; items: EssentialItem[]; link?: Cta }) {
  return (
    <section className="essentials">
      <Reveal className="pp-headrow">
        <h2 className="pp-h2">{title}</h2>
        {link && <CtaButton {...link} kind="link" />}
      </Reveal>
      <div className="essentials__grid">
        {items.map((e, i) => (
          <Reveal as="article" className={`ess ${e.imgFirst ? 'ess--imgfirst' : ''}`} key={e.title} delay={i * 120}>
            {e.isNew && <p className="new-label">New</p>}
            <h3>{e.title}</h3>
            <p>{e.sub}</p>
            <CtaButton {...(e.link ?? { label: 'Learn more' })} kind="link" />
            <img src={e.img} alt="" loading="lazy" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export type OtherItem = { title: string; text: string; img: string }

export function SignificantOthers({ title = 'Significant others.', items, link, white = true }: { title?: string; items: OtherItem[]; link?: Cta; white?: boolean }) {
  const [open, setOpen] = useState(0)
  return (
    <section className={`expand ${white ? 'expand--onwhite' : ''}`}>
      <Reveal className="pp-headrow">
        <h2 className="pp-h2">{title}</h2>
        {link && <CtaButton {...link} kind="link" />}
      </Reveal>
      <Reveal className="expand__box" variant="scale">
        <div className="expand__list">
          {items.map((e, i) => (
            <div className={`acc ${open === i ? 'is-open' : ''}`} key={e.title}>
              <button className="acc__head" aria-expanded={open === i} onClick={() => setOpen(i)}>
                {e.title}
                <span className="acc__chev" aria-hidden="true" />
              </button>
              <div className="acc__body">
                <p>{e.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="expand__media">
          {items.map((e, i) => (
            <img key={e.img} src={e.img} alt="" className={open === i ? 'is-on' : ''} loading="lazy" />
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export type DirCol = { label: string; big?: boolean; links: (string | { label: string; to: string })[]; extra?: string[] }

export function Directory({ title, cols }: { title: string; cols: DirCol[] }) {
  return (
    <section className="pdir">
      <Reveal as="h2" className="pdir__title">
        {title}
      </Reveal>
      <div className="pdir__cols pdir__cols--n" style={{ gridTemplateColumns: `repeat(${cols.length}, max-content)` }}>
        {cols.map((c, ci) => (
          <Reveal stagger={30} variant="fade" delay={ci * 90} key={c.label}>
            <p className="pdir__label stagger-item">{c.label}</p>
            {c.links.map((l) => {
              const label = typeof l === 'string' ? l : l.label
              const to = typeof l === 'string' ? undefined : l.to
              return to ? (
                <Link to={to} key={label} className={`${c.big ? 'pdir__big' : 'pdir__small'} stagger-item`}>
                  {label}
                </Link>
              ) : (
                <a href="#" key={label} onClick={(e) => e.preventDefault()} className={`${c.big ? 'pdir__big' : 'pdir__small'} stagger-item`}>
                  {label}
                </a>
              )
            })}
            {c.extra?.map((x, i) => (
              <a href="#" key={x} onClick={(e) => e.preventDefault()} className={`pdir__small stagger-item ${i === 0 ? 'pdir__gap' : ''}`}>
                {x}
              </a>
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
