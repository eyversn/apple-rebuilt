import { useEffect, useState } from 'react'
import { AppleGlyph, CtaButton, CtaRow, Footnotes, Carousel, MediaCard } from '../components/kit'
import { ChapterNav } from '../components/kit'
import { Reveal, Scene } from '../lib/motion'
import '../styles/product.css'
import './AirPods.css'
import { asset } from '../lib/asset'
import { prefersReducedMotion } from '../lib/hooks'

const P = (f: string) => asset('apple.com-airpods', `assets/${f}`)

const MAX_COLORS = [
  { id: 'stardust', name: 'Starlight', file: 'airpods_max_stardust__l9lr6719rmaa_large_2x.png' },
  { id: 'black', name: 'Midnight', file: 'airpods_max_black__x3byrd2venmu_large_2x.png' },
  { id: 'blue', name: 'Blue', file: 'airpods_max_blue__fsfaleh1smuu_large_2x.png' },
  { id: 'purple', name: 'Purple', file: 'airpods_max_purple__d9y3g3n7cnyq_large_2x.png' },
  { id: 'orange', name: 'Orange', file: 'airpods_max_orange__gln3ifz5o9ei_large_2x.png' },
]

const COMPARE = [
  { img: 'compare_airpods_4__fy4e25bzx1u2_large.png', name: 'AirPods 4', tag: '', desc: 'The next evolution of sound and comfort.', price: '$129' },
  { img: 'compare_airpods_4_noise_cancellation__fnt5kzpmite2_large.png', name: 'AirPods 4', tag: 'Active Noise Cancellation', desc: 'The next evolution of sound, comfort, and noise control.', price: '$179' },
  { img: 'compare_airpods_pro_3__fci7ellhiziy_large.png', name: 'AirPods Pro 3', tag: '', isNew: true, desc: 'The world’s best in-ear Active Noise Cancellation, with heart rate sensing during workouts.', price: '$249' },
  { img: 'compare_airpods_max__b14s2x6q07rm_large.png', name: 'AirPods Max', tag: '', desc: 'The ultimate over-ear listening experience.', price: '$549' },
]

// Una fila por característica: [icono, texto por columna] (null = no disponible)
const ROWS: { icon: string; cells: (string | null)[] }[] = [
  { icon: 'icon_active_noise_cancellation__f0zb8b8383qu_large.png', cells: [null, 'Active Noise Cancellation', 'Up to 4x more Active Noise Cancellation than original AirPods Pro', 'Pro-level Active Noise Cancellation'] },
  { icon: 'icon_group_2__cp1rxn5o3qvm_large.png', cells: [null, 'Adaptive Audio and Transparency mode', 'Adaptive Audio and Transparency mode', 'Transparency mode'] },
  { icon: 'icon_spatial_audio__kmoa5vlnkdmm_large.png', cells: ['Personalized Spatial Audio with dynamic head tracking', 'Personalized Spatial Audio with dynamic head tracking', 'Personalized Spatial Audio with dynamic head tracking', 'Personalized Spatial Audio with dynamic head tracking'] },
  { icon: 'icon_heart_rate__elak8j1kwygm_large.png', cells: [null, null, 'Heart rate sensing during workouts', null] },
  { icon: 'icon_ear_badge_waveform__e2vm4vpt7moi_large.png', cells: [null, null, 'Hearing Test, Hearing Aid, and Hearing Protection features', null] },
  { icon: 'icon_live_translation__cn8ko346dowi_large.png', cells: [null, 'Live Translation', 'Live Translation', null] },
]
const BATTERY = [
  ['5 hrs', 'Up to 5 hours of listening time on a single charge'],
  ['5 hrs', 'Up to 5 hours of listening time on a single charge (up to 4 hours with Active Noise Cancellation)'],
  ['8 hrs', 'Up to 8 hours of listening time on a single charge with Active Noise Cancellation'],
  ['20 hrs', 'Up to 20 hours of listening time on a single charge with Active Noise Cancellation'],
]
const CHIPS = ['h2', 'h2', 'h2', 'h1']

const KNOW = [
  { eyebrow: 'Heart Rate Sensing', title: 'Track your heart rate and calories burned during workouts.', img: 'card_heart_rate_sensing__exas9s71qo4m_large_2x.jpg' },
  { eyebrow: 'Live Translation', title: 'Easily communicate across languages.', img: 'card_live_translation__ep68h9wscbee_large_2x.jpg' },
  { eyebrow: 'Active Noise Cancellation', title: 'Control what you hear. And what you don’t.', img: 'card_noise_cancellation__bcl69t06noci_large_2x.jpg' },
  { eyebrow: 'Hearing Health', title: 'Keep in touch with your hearing.', img: 'card_hearing_health__ss2uxyv3j5m6_large_2x.jpg', dark: true },
  { eyebrow: 'Personalized Spatial Audio', title: 'Sound that surrounds you.', img: 'card_personalized_spatial_audio__d9ghs2utja82_large_2x.jpg', dark: true },
]

function PauseButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button className="ap-pause" onClick={onToggle} aria-label={playing ? 'Pausar' : 'Reproducir'}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        {playing ? (
          <>
            <rect x="4" y="3" width="2.6" height="10" rx="1" />
            <rect x="9.4" y="3" width="2.6" height="10" rx="1" />
          </>
        ) : (
          <path d="M5 3.2v9.6c0 .5.5.8 1 .5l7.6-4.8a.6.6 0 0 0 0-1L6 2.7c-.5-.3-1 0-1 .5Z" />
        )}
      </svg>
    </button>
  )
}

export default function AirPods() {
  const [maxIdx, setMaxIdx] = useState(0)
  const [maxPlay, setMaxPlay] = useState(!prefersReducedMotion())
  const [heroPlay, setHeroPlay] = useState(!prefersReducedMotion())

  useEffect(() => {
    if (!maxPlay) return
    const id = window.setInterval(() => setMaxIdx((i) => (i + 1) % MAX_COLORS.length), 2600)
    return () => window.clearInterval(id)
  }, [maxPlay])

  return (
    <div className="pp airpods page-enter">
      <ChapterNav
        items={[
          { label: 'AirPods', icon: P('airpods_4__fqax1brwh46e_large.svg') },
          { label: 'AirPods Pro', icon: P('airpods_pro_light__ets5a19rt3au_large.svg'), isNew: true },
          { label: 'AirPods Max', icon: P('airpods_max_light__cvaaddhgazqu_large.svg') },
          { label: 'Compare', icon: P('airpods_compare_light__cmuvdvbxj1w2_large.svg') },
          { label: 'Accessories', icon: P('airpods_accessories_light__c4ipghd3spsi_large.svg'), to: '/accessories' },
          { label: 'Apple Music', icon: P('apple_music_light__fexraacz3dme_large.svg'), to: '/entertainment' },
        ]}
      />
      <div className="pp-promo ap-promo">
        Buy AirPods Pro 3 and get 3 months of Apple Fitness+* and Apple Music** free.{' '}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Buy ›
        </a>
      </div>

      {/* AirPods Pro 3: el estuche "se abre" al hacer scroll (fundido entre fotogramas) */}
      <Scene className="ap-card ap-pro">
        <div className="ap-pro__frames">
          <img src={P('hero_startframe__f6btrn4bhpyu_large_2x.jpg')} alt="AirPods Pro 3" />
          <img src={P('hero_endframe__calpooy4ucr6_large_2x.jpg')} alt="" aria-hidden="true" className="ap-pro__end" />
        </div>
        <Reveal className="ap-card__foot" stagger={90}>
          <div>
            <h2 className="ap-card__title stagger-item">AirPods Pro 3</h2>
            <p className="ap-card__sub stagger-item">The world’s best in-ear Active Noise Cancellation.</p>
            <p className="ap-card__price stagger-item">$249</p>
          </div>
          <CtaRow ctas={[{ label: 'Learn more', small: true }, { label: 'Buy', kind: 'secondary', small: true }]} className="stagger-item" />
        </Reveal>
      </Scene>

      {/* AirPods 4: foto a sangre con movimiento lento */}
      <section className={`ap-card ap-four on-dark ${heroPlay ? 'is-playing' : ''}`}>
        <img className="ap-four__bg" src={P('airpods_startframe__fesgym4ta7u6_large.jpg')} alt="Persona escuchando con AirPods 4" />
        <img className="ap-four__bg ap-four__bg--b" src={P('hero__gb4d3fd8jnu6_large.jpg')} alt="" aria-hidden="true" />
        <PauseButton playing={heroPlay} onToggle={() => setHeroPlay((p) => !p)} />
        <Reveal className="ap-card__foot" stagger={90}>
          <div>
            <h2 className="ap-card__title stagger-item">AirPods 4</h2>
            <p className="ap-card__sub stagger-item">Iconic. Now supersonic.</p>
            <p className="ap-card__price stagger-item">
              Starting at $129 <span>With Active Noise Cancellation $179</span>
            </p>
          </div>
          <div className="cta-row stagger-item">
            <CtaButton label="Learn more" kind="primary" small />
            <CtaButton label="Buy" kind="secondary" small />
          </div>
        </Reveal>
      </section>

      {/* AirPods Max: texto gigante detrás y colores que cambian */}
      <section className="ap-card ap-max">
        <PauseButton playing={maxPlay} onToggle={() => setMaxPlay((p) => !p)} />
        <Reveal className="ap-max__stage" variant="scale">
          <img className="ap-max__logo" src={P('airpods_max_logo__bdgdixidcqcy_large_2x.jpg')} alt="AirPods Max" />
          <div className="ap-max__phones">
            {MAX_COLORS.map((c, i) => (
              <img key={c.id} src={P(c.file)} alt={i === maxIdx ? `AirPods Max en ${c.name}` : ''} className={i === maxIdx ? 'is-on' : ''} />
            ))}
          </div>
        </Reveal>
        <div className="ap-max__dots" role="tablist" aria-label="Colores">
          {MAX_COLORS.map((c, i) => (
            <button key={c.id} role="tab" aria-selected={i === maxIdx} aria-label={c.name} className={`ap-max__dot ap-max__dot--${c.id} ${i === maxIdx ? 'is-on' : ''}`} onClick={() => (setMaxIdx(i), setMaxPlay(false))} />
          ))}
        </div>
        <Reveal className="ap-card__foot" stagger={90}>
          <div>
            <p className="ap-card__sub stagger-item">Five fresh colors. Bold sound.</p>
            <p className="ap-card__price stagger-item">$549</p>
          </div>
          <CtaRow ctas={[{ label: 'Learn more', small: true }, { label: 'Buy', kind: 'secondary', small: true }]} className="stagger-item" />
        </Reveal>
      </section>

      {/* Comparador */}
      <section className="ap-compare">
        <Reveal as="h2" className="pp-h2 ap-center">
          Which AirPods are
          <br />
          right for you?
        </Reveal>
        <div className="ap-table">
          <Reveal className="ap-row ap-row--head" stagger={90}>
            {COMPARE.map((c) => (
              <div className="ap-cell stagger-item" key={c.name + c.tag}>
                <img src={P(c.img)} alt="" />
                <p className="new-label">{c.isNew ? 'New' : ' '}</p>
                <h3>{c.name}</h3>
                <p className="ap-tag">{c.tag || ' '}</p>
                <p className="ap-desc">{c.desc}</p>
                <p className="ap-price">{c.price}</p>
                <CtaButton label="Buy" kind="primary" small />
                <CtaButton label="Learn more" kind="link" />
              </div>
            ))}
          </Reveal>
          {ROWS.map((r) => (
            <Reveal className="ap-row" stagger={60} variant="fade" key={r.icon}>
              {r.cells.map((cell, i) => (
                <div className="ap-cell stagger-item" key={i}>
                  {cell ? (
                    <>
                      <img className="ap-icon" src={P(r.icon)} alt="" />
                      <p>{cell}</p>
                    </>
                  ) : (
                    <span className="ap-none">—</span>
                  )}
                </div>
              ))}
            </Reveal>
          ))}
          <Reveal className="ap-row" stagger={60} variant="fade">
            {BATTERY.map(([h, t], i) => (
              <div className="ap-cell stagger-item" key={i}>
                <p className="ap-hrs">{h}</p>
                <p>{t}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="ap-row" stagger={60} variant="fade">
            {CHIPS.map((c, i) => (
              <div className="ap-cell stagger-item" key={i}>
                <img className="ap-icon" src={P(`icon_chip_${c}__${c === 'h1' ? 'b5rbu0m5qnn6' : 'eha0qpovcbki'}_large.png`)} alt="" />
                <p>{c === 'h1' ? 'Hey Siri' : 'Voice Isolation, Hey Siri, and Siri Interactions'}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <p className="ap-center">
          <CtaButton label="Compare all AirPods models" kind="link" />
        </p>
      </section>

      {/* Conoce los AirPods */}
      <section className="discover ap-know">
        <Reveal as="h2" className="pp-h2 ap-center">
          Get to know AirPods.
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Conoce los AirPods">
            {KNOW.map((k) => (
              <MediaCard key={k.eyebrow} img={P(k.img)} eyebrow={k.eyebrow} title={k.title} dark={!!k.dark} className="ap-mcard" />
            ))}
          </Carousel>
        </Reveal>
      </section>

      {/* Apple Music */}
      <section className="ap-music">
        <Reveal className="ap-music__copy" variant="left">
          <p className="ap-music__logo">
            <AppleGlyph size={22} />
            Music
          </p>
          <h2>Get 3 months of Apple Music free with your AirPods.**</h2>
          <CtaButton label="Learn more" kind="link" to="/entertainment" />
        </Reveal>
        <Reveal className="ap-music__stack" variant="right">
          <img className="ap-music__back" src={P('music_album_stack__bi4gk5n0vwb6_large_2x.png')} alt="" />
          <img className="ap-music__front" src={P('614x614bb.jpg')} alt="Portada de álbum" />
        </Reveal>
      </section>

      {/* Servicios */}
      <section className="ap-services">
        <Reveal className="ap-services__grid" stagger={90}>
          {[
            ['icon_large.svg', 'Fast delivery or pickup', 'Enjoy two-hour delivery from an Apple Store, free delivery, or easy pickup.', 'Learn more'],
            ['icon_large (1).svg', 'Pay monthly at 0% APR', 'You can pay over time when you choose to check out at Apple with Apple Card Monthly Installments.†', 'Learn more'],
            ['icon_large (2).svg', 'Get help buying', 'Have a question? Call a Specialist or chat online.', 'Contact us'],
            ['icon_large (3).svg', 'Make them yours', 'Engrave your AirPods with your initials or favorite emoji — free. Only at Apple.', 'Learn more'],
          ].map(([icon, t, d, l]) => (
            <div className="ap-service stagger-item" key={t}>
              <img src={P(icon)} alt="" />
              <h3>{t}</h3>
              <p>{d}</p>
              <CtaButton label={l} kind="link" />
            </div>
          ))}
        </Reveal>
      </section>

      <Footnotes
        items={[
          '* New subscribers only. Plan automatically renews until cancelled. Restrictions and other terms apply. A subscription is required for Apple Fitness+.',
          '** New subscribers only. Offer is available for new Apple Music subscribers with a new eligible device for a limited time only.',
          '1. Built-in heart rate monitor is intended for use during workouts with the Fitness app and compatible third-party apps.',
          '2. Live Translation is available in beta. Some features may not be available in all regions or languages.',
          '† Apple Card Monthly Installments (ACMI) is a 0% APR payment option that is only available if you select it at checkout in the U.S.',
        ]}
      />
    </div>
  )
}
