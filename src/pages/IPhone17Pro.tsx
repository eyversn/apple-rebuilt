import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Carousel, CtaButton, DetailModal, Footnotes, type ModalContent } from '../components/kit'
import { Directory, WhyBuy } from '../components/landing'
import { CountUp, Reveal, Scene } from '../lib/motion'
import './IPhone17Pro.css'
import { asset } from '../lib/asset'
import { useInView } from '../lib/hooks'

const I = (f: string) => asset('apple.com-iphone', `assets-i17/${f}`)

/* ---------- Piezas reutilizables de esta página ---------- */

/** Dos fotogramas: el final aparece al hacer scroll (mode=scroll) o al entrar en pantalla (mode=view). */
function Frames({ start, end, alt, mode = 'scroll', className = '' }: { start: string; end: string; alt: string; mode?: 'scroll' | 'view'; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, '0px 0px -30% 0px')
  const [late, setLate] = useState(false)
  useEffect(() => {
    if (mode === 'view' && seen) {
      const t = window.setTimeout(() => setLate(true), 600)
      return () => window.clearTimeout(t)
    }
  }, [mode, seen])
  const body = (
    <>
      <img src={start} alt={alt} />
      <img src={end} alt="" aria-hidden="true" className="frames__end" />
    </>
  )
  if (mode === 'scroll') {
    return (
      <Scene as="div" className={`frames frames--scroll ${className}`}>
        {body}
      </Scene>
    )
  }
  return (
    <div ref={ref} className={`frames frames--view ${late ? 'is-late' : ''} ${className}`}>
      {body}
    </div>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="i17-eyebrow stagger-item">{children}</p>
}

function Intro({ eyebrow, title, children, left = false }: { eyebrow?: string; title: ReactNode; children?: ReactNode; left?: boolean }) {
  return (
    <Reveal className={`i17-intro ${left ? 'i17-intro--left' : ''}`} stagger={110}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="i17-h2 stagger-item">{title}</h2>
      {children && <div className="i17-copy stagger-item">{children}</div>}
    </Reveal>
  )
}

function PillButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="i17-pill" onClick={onClick}>
      {label}
      <span aria-hidden="true">+</span>
    </button>
  )
}

function CaptionCard({ img, title, text, className = '' }: { img: string; title: string; text: ReactNode; className?: string }) {
  return (
    <figure className={`capcard ${className}`}>
      <div className="capcard__img">
        <img src={img} alt="" loading="lazy" />
      </div>
      <figcaption>
        <b>{title}</b> {text}
      </figcaption>
    </figure>
  )
}

/* ---------- Datos ---------- */

const HIGHLIGHTS = [
  { title: 'Heat-forged aluminum unibody design for exceptional pro capability.', start: 'highlights_design_startframe__dvaw74n1gkq6_large.jpg', end: 'highlights_design_endframe__eu8gj0kqlmoi_large.jpg' },
  { title: 'All 48MP rear cameras with the longest zoom ever on iPhone.', start: 'highlights_camera_startframe__b7yvbnzmcpn6_large.jpg', end: 'highlights_camera_endframe__e72sxwhaxhyu_large.jpg' },
  { title: 'Up to 8x optical-quality zoom. Get closer than ever.', start: 'highlights_zoom_startframe__bsrq541rez42_large.jpg', end: 'highlights_zoom_endframe__dyqkn2swjbsm_large.jpg' },
  { title: 'A19 Pro chip with a vapor chamber for sustained performance.', start: 'highlights_chip_startframe__df5yq7vkc1w2_large.jpg', end: 'highlights_chip_endframe__d06u2zxywxme_large.jpg' },
  { title: 'Apple Intelligence. Effortlessly helpful every day.', start: 'highlights_apple_intelligence__c9a098yssb8m_large.jpg', end: 'highlights_apple_intelligence__c9a098yssb8m_large.jpg' },
  { title: 'iOS 26. New look. Even more magic.', start: 'highlights_ios__e4213yr3208y_large.jpg', end: 'highlights_ios__e4213yr3208y_large.jpg' },
]

const VIEWER = [
  { id: 'colors', label: 'Colors', text: 'Choose from three bold finishes: Cosmic Orange, Deep Blue, and Silver.' },
  { id: 'aluminum', label: 'Aluminum unibody', text: 'A heat-forged aluminum unibody is lighter and dissipates heat better than titanium.', start: 'viewer_aluminum_startframe__gj3hxocmxvu6_large.jpg', end: 'viewer_aluminum_endframe__vzmq7vk7jr6y_large.jpg' },
  { id: 'vapor', label: 'Vapor chamber', text: 'A laser-welded vapor chamber moves heat away from the A19 Pro chip.', start: 'viewer_vapor_chamber_startframe__be4c0i07jc82_large.jpg', end: 'viewer_vapor_chamber_endframe__gcrapu9r79aq_large.jpg' },
  { id: 'ceramic', label: 'Ceramic Shield', text: 'Ceramic Shield 2 on the front offers 3x better scratch resistance.', img: 'ceramic_shield__cv0z40rccqy6_large.jpg' },
  { id: 'display', label: 'Immersive pro display', text: 'Our brightest display ever, with ProMotion up to 120Hz and Always-On.', img: 'pro_display__bvu4xbhsdpf6_large.jpg' },
  { id: 'camera', label: 'Camera Control', text: 'Quickly access camera tools with a press or a slide.', img: 'camera_control__gl7rgu1l9066_large.jpg' },
  { id: 'action', label: 'Action button', text: 'Customize it to launch your favorite feature.', start: 'viewer_action_button_startframe__tazmxbcbjoqm_large.jpg', end: 'viewer_action_button_endframe__cgvuris19woi_large.jpg' },
]
const COLORS = [
  { id: 'orange', name: 'Cosmic Orange', hex: '#f77e2d', img: 'colors_orange__cr2oq3n1dwk2_large.jpg' },
  { id: 'blue', name: 'Deep Blue', hex: '#2f3a55', img: 'colors_blue__li170wg4gkae_large.jpg' },
  { id: 'silver', name: 'Silver', hex: '#e3e4e6', img: 'colors_silver__eb8fu7zfvwmu_large.jpg' },
]

const FOCALS = [
  { id: '200', label: '200 mm', zoom: '8x', img: '200mm__b8j6610sgpma_large.jpg' },
  { id: '100', label: '100 mm', zoom: '4x', img: '100mm__b0gky74liqb6_large.jpg' },
  { id: '48', label: '48 mm', zoom: '2x', img: '48mm__bcnb2zqpydr6_large.jpg' },
  { id: '35', label: '35 mm', zoom: '1.5x', img: '35mm__gcr9ng5exueu_large.jpg' },
  { id: '28', label: '28 mm', zoom: '1.2x', img: '28mm__gg1nbwfultui_large.jpg' },
  { id: '24', label: '24 mm', zoom: '1x', img: '24mm__eyyrr19ky7ee_large.jpg' },
  { id: '13', label: '13 mm', zoom: '0.5x', img: '13mm__cn8a4mew7a2q_large.jpg' },
  { id: 'macro', label: 'Macro', zoom: 'Macro', img: 'macro__ev0r6s4jrbwy_large.jpg' },
]

const FRONT = [
  { id: 'photos', label: 'Center Stage for photos', img: 'center_stage__c0j7lsp0wj6u_large.jpg' },
  { id: 'dual', label: 'Dual Capture video', img: 'dual_capture_startframe__jevqpvfvw96y_large.jpg' },
  { id: 'stab', label: 'Ultra-stabilized video', img: 'stabilized_video__ezglu6isnrwy_large.jpg' },
  { id: 'calls', label: 'Center Stage for video calls', img: 'smart_group_selfie_endframe__b6pnnhfntrte_large.jpg' },
]

const UPGRADE: Record<string, { cpu: string; gpu: string; pro: string; max: string }> = {
  'iPhone 14 Pro': { cpu: '40% faster', gpu: '2x faster', pro: '10 more hours', max: '16 more hours' },
  'iPhone 15 Pro': { cpu: '30% faster', gpu: '1.6x faster', pro: '8 more hours', max: '10 more hours' },
  'iPhone 16 Pro': { cpu: '10% faster', gpu: '1.4x faster', pro: '6 more hours', max: '6 more hours' },
  'iPhone 13 Pro': { cpu: '55% faster', gpu: '2.4x faster', pro: '12 more hours', max: '18 more hours' },
}

const COMPARE_MODAL: Record<string, ModalContent> = {
  design: {
    eyebrow: 'Compare iPhone design',
    title: 'Built from the inside out.',
    blocks: [
      { text: <><b>Aluminum unibody.</b> Heat-forged aluminum is lighter and moves heat away from the chip.</>, img: I('unibody__beiiszaqty3m_large.jpg') },
      { text: <><b>Ceramic Shield 2.</b> Up to 3x better scratch resistance on the front.</>, img: I('ceramic_shield__cv0z40rccqy6_large.jpg') },
    ],
  },
  cameras: {
    eyebrow: 'Compare iPhone cameras',
    title: 'Three 48MP Fusion cameras.',
    blocks: [
      { text: <><b>The longest Telephoto ever.</b> Up to 8x optical-quality zoom with an equivalent 200 mm focal length.</>, img: I('200mm__b8j6610sgpma_large.jpg') },
      { text: <><b>48MP Ultra Wide.</b> Detailed wide shots and stunning macro photography.</>, img: I('uw48mp__fxddw4t4p5qq_large.jpg') },
    ],
  },
  performance: {
    eyebrow: 'Compare iPhone performance',
    title: 'A19 Pro. Power that lasts.',
    blocks: [
      { text: <><b>Up to 40% better sustained performance</b> thanks to the vapor chamber.</>, img: I('vapor_chamber__ghepoq1a90a6_large.jpg') },
      { text: <><b>Best-ever battery life</b> on iPhone 17 Pro Max.</>, img: I('battery__fnlwe1uwg66a_xlarge.jpg') },
    ],
  },
}

/* ---------- Página ---------- */

export default function IPhone17Pro() {
  const [viewer, setViewer] = useState('colors')
  const [color, setColor] = useState('orange')
  const [focal, setFocal] = useState('200')
  const [front, setFront] = useState('photos')
  const [model, setModel] = useState('iPhone 14 Pro')
  const [modal, setModal] = useState<ModalContent | null>(null)
  const closeModal = useCallback(() => setModal(null), [])

  const v = VIEWER.find((x) => x.id === viewer)!
  const f = FOCALS.find((x) => x.id === focal)!
  const up = UPGRADE[model]

  return (
    <div className="i17 page-enter">
      <div className="i17-promo">Get up to $195–$685 in credit toward iPhone 17 Pro when you trade in iPhone 13 or higher.¹</div>

      {/* Héroe */}
      <section className="i17-hero">
        <h1 className="sr-only">iPhone 17 Pro</h1>
        <Frames start={I('hero_startframe__fd0s9s949fu6_xlarge.jpg')} end={I('hero_endframe__gb7f6nb06rau_xlarge.jpg')} alt="iPhone 17 Pro en Cosmic Orange" mode="view" className="i17-hero__frames" />
        <Reveal className="i17-hero__buy" delay={500}>
          <CtaButton label="Buy" kind="primary" small />
          <p>From $1099 or $45.79/mo. for 24 mo.*</p>
        </Reveal>
      </section>

      {/* Destacados */}
      <section className="i17-highlights on-dark">
        <Reveal className="i17-headrow">
          <h2 className="i17-h2">Get the highlights.</h2>
          <a href="#" className="tlink" onClick={(e) => e.preventDefault()}>
            Watch the film
          </a>
        </Reveal>
        <Carousel center autoplay={5200} dots label="Destacados">
          {HIGHLIGHTS.map((h) => (
            <article className="hl" key={h.title}>
              <p className="hl__title">{h.title}</p>
              <div className="hl__frames">
                <img src={I(h.start)} alt="" />
                <img src={I(h.end)} alt="" className="hl__end" />
              </div>
            </article>
          ))}
        </Carousel>
      </section>

      {/* Diseño */}
      <section className="i17-sec">
        <Intro eyebrow="Design" title={<>Unibody enclosure.<br />Makes a strong case for itself.</>}>
          Introducing iPhone 17 Pro and iPhone 17 Pro Max, designed from the inside out to be the most powerful iPhone models ever made. At the core of the new design is a heat-forged aluminum unibody enclosure that maximizes performance, battery capacity, and durability.
        </Intro>
        <Frames start={I('design_startframe__fcp8vrjh5eeu_large.jpg')} end={I('design_endframe__7k7qs1qlnpu6_large.jpg')} alt="Estructura de aluminio del iPhone 17 Pro" className="i17-design" />
        <div className="i17-center">
          <PillButton label="Compare iPhone design" onClick={() => setModal(COMPARE_MODAL.design)} />
        </div>
      </section>

      {/* Visor interactivo */}
      <section className="i17-sec i17-sec--gray">
        <Reveal as="h2" className="i17-h2 i17-pad">
          Take a closer look.
        </Reveal>
        <Reveal className="viewer" variant="scale">
          <ul className="viewer__list">
            {VIEWER.map((x) => (
              <li key={x.id} className={viewer === x.id ? 'is-on' : ''}>
                <button onClick={() => setViewer(x.id)} aria-pressed={viewer === x.id}>
                  {x.id === 'colors' ? <span className="viewer__dot" style={{ background: COLORS.find((c) => c.id === color)!.hex }} /> : <span className="viewer__plus">+</span>}
                  {x.label}
                </button>
                {viewer === x.id && (
                  <div className="viewer__detail">
                    <p>{x.text}</p>
                    {x.id === 'colors' && (
                      <div className="viewer__swatches">
                        {COLORS.map((c) => (
                          <button key={c.id} aria-label={c.name} className={color === c.id ? 'is-on' : ''} style={{ background: c.hex }} onClick={() => setColor(c.id)} />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="viewer__stage" key={viewer + (viewer === 'colors' ? color : '')}>
            {viewer === 'colors' ? (
              <img src={I(COLORS.find((c) => c.id === color)!.img)} alt="" />
            ) : v.start ? (
              <Frames start={I(v.start)} end={I(v.end!)} alt={v.label} mode="view" />
            ) : (
              <img src={I(v.img!)} alt={v.label} />
            )}
          </div>
        </Reveal>
      </section>

      {/* Cámaras */}
      <section className="i17-sec">
        <Intro eyebrow="Cameras" title="A big zoom forward." />
        <div className="i17-camhero">
          <Frames start={I('camera_hero_startframe__ry7a2khoa6qi_xlarge.jpg')} end={I('camera_hero_endframe__bj7hg5poypn6_xlarge.jpg')} alt="Cámaras traseras del iPhone 17 Pro" />
          <Reveal className="i17-stats" stagger={140}>
            <p className="stagger-item">
              Up to <strong>8x</strong> optical-quality zoom
            </p>
            <p className="stagger-item">
              All <strong>48MP</strong> rear cameras
            </p>
          </Reveal>
        </div>
        <Reveal className="i17-copy i17-copy--center">
          Across the iPhone 17 Pro camera system, you’ll find innovation that goes to great lengths. The telephoto features the next generation of our tetraprism design and a 56 percent larger sensor. With an equivalent 200 mm focal length, the 8x optical-quality zoom makes this <b>the longest iPhone Telephoto ever</b> — offering 16x total optical zoom range.
        </Reveal>

        <Reveal className="zoom" variant="fade">
          <div className="zoom__stage">
            {FOCALS.map((x) => (
              <img key={x.id} src={I(x.img)} alt={x.id === focal ? `Foto a ${x.label}` : ''} className={x.id === focal ? 'is-on' : ''} />
            ))}
          </div>
          <div className="zoom__picker" role="radiogroup" aria-label="Distancia focal">
            {FOCALS.map((x) => (
              <button key={x.id} role="radio" aria-checked={x.id === focal} className={x.id === focal ? 'is-on' : ''} onClick={() => setFocal(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <p className="zoom__label" key={f.zoom}>
            {f.zoom}
          </p>
        </Reveal>

        <Reveal className="i17-copy i17-copy--center">
          Like having <b>8 pro lenses in your pocket</b>. Super-high-resolution <b>24MP photos by default</b>.
        </Reveal>
        <Frames start={I('pro_camera_system_v02_statics_startframe__fno1mq78v7iq_xlarge.jpg')} end={I('pro_camera_system_v02_statics_endframe__fdbmrfy1xsuy_xlarge.jpg')} alt="Sistema de cámaras por dentro" className="i17-wide" />
        <Reveal className="i17-specs" stagger={110}>
          {[
            ['48MP Fusion Main camera', ['24/48 mm focal length (1x/2x)', 'ƒ/1.78 aperture', '2.44 µm quad-pixel (1.22 µm individual)']],
            ['48MP Fusion Ultra Wide camera', ['13 mm focal length (.5x/macro)', 'ƒ/2.2 aperture', '1.4 µm quad-pixel (0.7 µm individual)']],
            ['48MP Fusion Telephoto camera', ['100/200 mm focal length (4x/8x)', 'ƒ/2.8 aperture', '1.4 µm quad-pixel (0.7 µm individual)']],
          ].map(([t, lines]) => (
            <div className="stagger-item" key={t as string}>
              <h3>{t as string}</h3>
              {(lines as string[]).map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          ))}
        </Reveal>

        <Reveal as="h3" className="i17-h3 i17-pad">
          Pro results down to the pixel.
        </Reveal>
        <Carousel label="Resultados de la cámara">
          {[
            ['night_mode__ck9xa9ku3fxy_large.jpg', 'Low-light photography and Night mode.', 'Capture sharp, detailed, bright images with natural colors, even when it’s dark.'],
            ['48mp__tuwanegt2r6u_large.jpg', 'All 48MP rear cameras.', 'Pro Fusion cameras capture more detailed images at every zoom range and light level.'],
            ['photographic_styles__ejdtzof0t8sy_large.jpg', 'Photographic Styles.', 'Personalize the look of your photos with styles you can change after the shot.'],
            ['uw48mp__fxddw4t4p5qq_large.jpg', '48MP Ultra Wide.', 'Sharper wide shots and stunning macro photos.'],
            ['spatial_capture__bdvwxbm8sefm_large.jpg', 'Spatial photos and videos.', 'Relive your memories in three dimensions on Apple Vision Pro.'],
            ['clean_up__djkablowcniq_large.jpg', 'Clean Up.', 'Remove distractions from the background with a tap.'],
          ].map(([img, t, d]) => (
            <CaptionCard key={t} img={I(img)} title={t} text={d} className="capcard--photo" />
          ))}
        </Carousel>
      </section>

      {/* Cámara frontal */}
      <section className="i17-sec">
        <Intro title={<>18MP Center Stage front camera.<br />It’s a total frame changer.</>}>
          The new front camera gives you flexible ways to frame your photos and videos — and so much more. Tap to expand the field of view and rotate from portrait to landscape <b>without moving your iPhone</b>.
        </Intro>
        <div className="front">
          <div className="front__phone">
            {FRONT.map((x) => (
              <img key={x.id} src={I(x.img)} alt="" className={x.id === front ? 'is-on' : ''} />
            ))}
          </div>
          <div className="front__tabs" role="tablist">
            {FRONT.map((x) => (
              <button key={x.id} role="tab" aria-selected={x.id === front} className={x.id === front ? 'is-on' : ''} onClick={() => setFront(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <p className="i17-copy i17-copy--center">An all-new square sensor enables zoom and rotate options, for more flexible ways to frame selfies and videos. And it gets everyone in a group shot — automatically.</p>
        </div>
      </section>

      {/* Vídeo */}
      <section className="i17-sec">
        <div className="provideo">
          <Frames start={I('pro_video_startframe__btv9irq52tqu_large.jpg')} end={I('pro_video_endframe__fwo5u3efeve6_large.jpg')} alt="Vídeo grabado con iPhone 17 Pro" mode="view" />
          <img className="provideo__hw" src={I('video_hw__q1n3m8u4dtu2_large.png')} alt="" />
        </div>
        <Reveal className="i17-copy i17-copy--center">
          From home movies to Hollywood productions, iPhone 17 Pro is up to any challenge. With <b>more pro video features than ever</b> — like enhanced video stabilization, cinema-grade specs, and compatibility with industry-standard workflows — iPhone 17 Pro puts powerful filmmaking tools within reach.
        </Reveal>
        <Carousel label="Funciones de vídeo profesional">
          {[
            ['prores__mg5ug8qfvmqi_large.jpg', 'ProRes RAW.', 'iPhone 17 Pro is the first smartphone to support this industry-leading Apple-developed video codec.'],
            ['workflow__bkn9cfedtjua_large.jpg', 'Pro workflows.', 'Support for a wider color gamut with Apple Log 2, broadcast frame rates, and recording open gate.'],
            ['genlock__1zaxui1zpb6m_large.jpg', 'Genlock.', 'Sync video across multiple cameras for multicam productions.'],
          ].map(([img, t, d]) => (
            <CaptionCard key={t} img={I(img)} title={t} text={d} className="capcard--photo" />
          ))}
        </Carousel>
        <div className="i17-center">
          <PillButton label="Compare iPhone cameras" onClick={() => setModal(COMPARE_MODAL.cameras)} />
        </div>
      </section>

      {/* Rendimiento */}
      <section className="i17-sec">
        <Intro eyebrow="Performance" title={<>New dimensions<br />in power.</>}>
          Whether you’re working with intensive graphics or massive media files, iPhone 17 Pro offers blazing-fast performance — with advanced cooling technology. An Apple-designed laser-welded vapor chamber works with the aluminum unibody to move heat away from the A19 Pro chip, allowing for even <b>higher sustained performance</b>.
        </Intro>
        <Frames start={I('performance__fnvbyhvy8wy2_xlarge.jpg')} end={I('performance-hero_endframe__fazyny3rhsuy_xlarge.jpg')} alt="Juego en el iPhone 17 Pro" className="i17-wide" />
        <Reveal className="i17-specs" stagger={110}>
          <div className="stagger-item">
            <h3>A19 Pro chip</h3>
            <p>The Apple silicon powering iPhone 17 Pro delivers the highest iPhone performance ever, ideal for advanced gaming and the most demanding tasks.</p>
          </div>
          <div className="stagger-item">
            <h3>Graphics and speed</h3>
            <p>
              Paired with an innovative thermal design, the GPU and CPU deliver up to <b>40 percent better</b> sustained performance.
            </p>
          </div>
          <div className="stagger-item">
            <h3>Neural Accelerators</h3>
            <p>With Neural Accelerators integrated into each GPU core, iPhone 17 Pro is more powerful than ever when working with local AI models.</p>
          </div>
        </Reveal>
      </section>

      {/* Batería */}
      <section className="i17-sec">
        <Intro left title={<>Battery life.<br />All-time high.</>}>
          The new internal design creates significant additional room for battery capacity, giving iPhone 17 Pro Max the <b>best-ever iPhone battery life,</b> and up to 4 more hours per full charge compared to iPhone 15 Pro Max.
        </Intro>
        <Reveal variant="scale">
          <img className="i17-battery" src={I('battery__fnlwe1uwg66a_xlarge.jpg')} alt="iPhone 17 Pro en la mano reproduciendo una serie" loading="lazy" />
        </Reveal>
        <Reveal className="i17-nums" stagger={120}>
          <p className="stagger-item">
            Up to
            <strong>
              <CountUp to={33} suffix=" hours" />
            </strong>
            video playback on iPhone 17 Pro
          </p>
          <p className="stagger-item">
            Up to
            <strong>
              <CountUp to={39} suffix=" hours" />
            </strong>
            video playback on iPhone 17 Pro Max
          </p>
          <p className="stagger-item">
            Up to
            <strong>
              <CountUp to={50} suffix="% charge" />
              <br />
              in 20 minutes
            </strong>
            with high-wattage power adapter
          </p>
        </Reveal>
        <Reveal className="cmpbox" variant="up">
          <label>
            Compare with
            <select value={model} onChange={(e) => setModel(e.target.value)}>
              {Object.keys(UPGRADE).map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          <div className="cmpbox__grid" key={model}>
            <p>
              Up to<strong>{up.cpu}</strong>6-core CPU
            </p>
            <p>
              Up to<strong>{up.gpu}</strong>6-core GPU
            </p>
            <p>
              Up to<strong>{up.pro}</strong>video playback on iPhone 17 Pro
            </p>
            <p>
              Up to<strong>{up.max}</strong>video playback on iPhone 17 Pro Max
            </p>
          </div>
        </Reveal>
        <div className="i17-center">
          <PillButton label="Compare iPhone performance" onClick={() => setModal(COMPARE_MODAL.performance)} />
        </div>
      </section>

      {/* Todo en la familia */}
      <section className="i17-sec">
        <Intro eyebrow="All in the family" title={<>All the must-haves.<br />All on iPhone.</>} />
        <Reveal className="family3" variant="fade">
          <img className="family3__l" src={I('hero_features_left__di6j9fy7r7sm_large.jpg')} alt="" />
          <img className="family3__m" src={I('hero_features_middle__eddzsgmtowmu_large.jpg')} alt="" />
          <img className="family3__r" src={I('hero_features_right__obre21vuxvm2_large.jpg')} alt="" />
        </Reveal>
        <Reveal className="i17-copy i17-copy--center">
          The latest iPhone models come packed with advanced capabilities. Helpful Apple Intelligence features such as visual intelligence and Writing Tools to make your everyday easier. Fast, secure connections with <b>Wi-Fi 7, Bluetooth 6, 5G connectivity, and eSIM.</b> And safety features like Messages via satellite designed to give you peace of mind.
        </Reveal>

        {[
          {
            title: <>iOS 26. New look.<br />Even more magic.</>,
            link: 'Learn more about iOS 26',
            cards: [
              ['liquid_glass__f3e4ro3o20ey_large.jpg', 'Liquid Glass.', 'The new iOS design reflects and refracts what’s beneath it in real time, dynamically adapting to your content.'],
              ['lock_screen__emz68nbp82aa_large.jpg', 'A more vibrant Lock Screen.', 'The time dynamically adapts to your photo wallpaper and notifications, keeping your subject in view.'],
              ['call_screening__gmqlen1knwq6_large.jpg', 'Call Screening.', 'Automatically answers unknown callers. Once they share their name and reason for calling, your phone rings.'],
              ['hold_assist__dtwdrqn3q46e_large.jpg', 'Hold Assist.', 'Keeps your spot on hold while you wait for a live agent, then notifies you when they’re ready.'],
              ['messages__jbs2xx97ltu2_large.jpg', 'Messages.', 'Polls, backgrounds, and typing indicators in groups.'],
            ],
          },
          {
            title: <>Apple Intelligence.<br />Effortlessly helpful every day.</>,
            link: 'Learn more about Apple Intelligence',
            cards: [
              ['visual_intelligence__dzuk4k0u50cy_large.jpg', 'Visual intelligence.', 'Search, ask questions, and take action with the content on your iPhone screen.'],
              ['live_translation__gjnznbmmrwmm_large.jpg', 'Live Translation.', 'Automatically translate texts in Messages and get live translated captions in FaceTime.'],
              ['clean_up__djkablowcniq_large (1).jpg', 'Clean Up.', 'Remove unwanted distractions with a tap.'],
              ['genmoji__bmoajzac51yq_large.jpg', 'Genmoji.', 'Create the perfect emoji for any moment.'],
              ['writing_tools__dmyk5restfgy_large.jpg', 'Writing Tools.', 'Rewrite, proofread, and summarize text nearly everywhere you write.'],
            ],
          },
          {
            title: <>Stay connected.<br />On and off the grid.</>,
            cards: [
              ['esim__e0hyg3mvzc66_large.jpg', 'eSIM.', 'A built-in eSIM provides seamless connectivity without the need for a physical SIM card.'],
              ['esos__cnn8hqwav8r6_large.jpg', 'Messages via satellite.', 'Send and receive messages when you’re off the grid, right from the Messages app.'],
              ['roadside__b41dk5h9st36_large.jpg', 'Roadside Assistance via satellite.', 'Get help for things like a flat tire or dead car battery.'],
              ['find_my__d1l2hw5oucwi_large.jpg', 'Find My via satellite.', 'Share your location with friends and family when you’re off the grid.'],
              ['crash_detection__enjqx7t6ouoi_large.jpg', 'Crash Detection.', 'Calls for help if you’re in a severe car crash.'],
            ],
          },
        ].map((block, i) => (
          <div className="i17-shelf" key={i}>
            <Reveal className="i17-headrow">
              <h3 className="i17-h3">{block.title}</h3>
              {block.link && (
                <a href="#" className="tlink" onClick={(e) => e.preventDefault()}>
                  {block.link}
                </a>
              )}
            </Reveal>
            <Carousel label="Funciones">
              {block.cards.map(([img, t, d]) => (
                <CaptionCard key={t} img={I(img)} title={t} text={d} />
              ))}
            </Carousel>
          </div>
        ))}
      </section>

      {/* ¿Vale la pena cambiar? */}
      <section className="i17-sec">
        <Reveal className="upgrade" variant="up">
          <div className="upgrade__head">
            <h2>
              Worth the upgrade?
              <br />
              100 percent.
            </h2>
            <label>
              Select an iPhone to compare to iPhone 17 Pro:
              <select value={model} onChange={(e) => setModel(e.target.value)}>
                {Object.keys(UPGRADE).map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="upgrade__sub">
            A few ways <b>iPhone 17 Pro</b> gives you more.
          </p>
          <div className="upgrade__grid" key={model}>
            <div>
              <p>Forged aluminum unibody design</p>
              <img src={I('design_endframe__7k7qs1qlnpu6_large.jpg')} alt="" />
            </div>
            <div>
              <p>Up to</p>
              <strong>{up.max}</strong>
              <p>video playback on iPhone 17 Pro Max</p>
            </div>
            <div>
              <p>48MP rear cameras and Camera Control</p>
              <img src={I('hero_camera__f42igewygpqy_xlarge.jpg')} alt="" />
            </div>
            <div>
              <p>Up to</p>
              <strong>{up.gpu}</strong>
              <p>GPU performance</p>
            </div>
            <div>
              <p>18MP Center Stage front camera</p>
              <img src={I('center_stage__c0j7lsp0wj6u_large (1).jpg')} alt="" className="upgrade__phone" />
            </div>
            <div>
              <p>Record video in 4K 120 fps Dolby Vision</p>
              <img src={I('video__cz46yqsbgdyu_large.png')} alt="" className="upgrade__icon" />
            </div>
          </div>
          <div className="upgrade__trade">
            <img src={I('trade_in__dgo0xd1r38ae_large (1).jpg')} alt="Apple Trade In" />
            <p>Get credit toward a new iPhone when you trade in an eligible device.</p>
            <CtaButton label="Find your trade-in value" kind="link" />
          </div>
        </Reveal>
      </section>

      {/* Accesorios */}
      <section className="i17-sec">
        <Intro eyebrow="Accessories" title="Pro pairings.">
          <CtaButton label="Shop all iPhone accessories" kind="link" to="/accessories" />
        </Intro>
        <Reveal className="pairs" stagger={120}>
          {[
            ['case_techwoven__d2jor3f47rma_large.jpg', 'TechWoven Case.', 'Made from a custom technical woven fabric of multiple colored yarns. Available in five colors.'],
            ['strap__csrhykxu02i6_large.jpg', 'Crossbody Strap.', 'Allows you to comfortably wear your iPhone hands-free. Embedded flexible magnets make it effortless to adjust.'],
            ['case_silicone__65m4raqlgiqm_large.jpg', 'Silicone Case.', 'Six striking colors, now with two connection points for the new Crossbody Strap.'],
          ].map(([img, t, d]) => (
            <div className="stagger-item" key={t}>
              <CaptionCard img={I(img)} title={t} text={d} className="capcard--pair" />
            </div>
          ))}
        </Reveal>
      </section>

      <div className="i17-light">
        <WhyBuy
          title="Why Apple is the best place to buy iPhone."
          link={{ label: 'Shop iPhone', to: '/store' }}
          items={[
            { eyebrow: 'Apple Trade In', title: 'Save on a new iPhone with a trade-in.', sub: 'Get up to $195–$685 in credit toward iPhone 17 Pro when you trade in iPhone 13 or higher.¹', img: I('trade_in__dgo0xd1r38ae_large.jpg') },
            { eyebrow: 'Ways to Buy', title: 'Pay over time, interest-free.', sub: 'When you choose to check out at Apple with Apple Card Monthly Installments.**', img: I('buy__ch3klc5475qq_large.jpg') },
            { eyebrow: 'Carrier Deals at Apple', title: 'Get up to $830–$1100 in credit on a new iPhone.', sub: 'Explore deals that accept eligible trade-in devices in any condition.', img: I('carrier__cqfe34luxavm_large.jpg') },
            { eyebrow: 'Personal Setup', title: 'Make the most of your iPhone with an online session.', sub: 'Talk one on one with a Specialist to set up your device and discover new features.', img: I('setup__d57udtn3ff8m_large.jpg') },
            { eyebrow: 'Shop with a Specialist', title: 'Shop one on one with a Specialist.', sub: 'Online or in a store.', img: I('specialist__o60a9tdx6xea_large.jpg') },
            { eyebrow: 'Delivery and Pickup', title: 'Get flexible delivery and easy pickup.', sub: 'Choose two-hour delivery, free delivery, or easy pickup options.', img: I('deliver__bv1hy34hmcya_large.jpg') },
          ]}
        />

        <section className="keep">
          <Reveal className="i17-headrow">
            <h2 className="pp-h2">Keep exploring iPhone.</h2>
            <CtaButton label="Explore all iPhone" kind="link" to="/iphone" />
          </Reveal>
          <Reveal className="keep__box" variant="up">
            {[
              { img: 'iphone_17_pro__c4qscr35qsq6_large.jpg', colors: ['#f77e2d', '#2f3a55', '#e3e4e6'], name: 'iPhone 17 Pro', desc: 'Innovative design for ultimate performance and battery life.', price: 'From $1099 or $45.79/mo. for 24 mo.*', current: true, size: '6.9” or 6.3”', cam: 'iphone_17_promax_camera__es9js8xgwdkm_large.png', camText: ['48MP Pro Fusion camera system', '48MP Fusion Main', '48MP Fusion Ultra Wide', '48MP Fusion Telephoto'], gpu: '6-core GPU with Neural Accelerators', batt: 'Up to 39 hours video playback' },
              { img: 'iphone_air__f93t1ioa8oia_large.jpg', colors: ['#c6dbe6', '#efe7d6', '#e3e4e6', '#1d1d1f'], name: 'iPhone Air', desc: 'The thinnest iPhone ever. With the power of pro inside.', price: 'From $999 or $41.62/mo. for 24 mo.*', current: false, size: '6.5”', cam: 'iphone_air_camera__ftj27c7hrw2u_large.png', camText: ['48MP Fusion camera system', '48MP Fusion Main', '—', '—'], gpu: '5-core GPU with Neural Accelerators', batt: 'Up to 27 hours video playback' },
            ].map((p) => (
              <div className="keep__col" key={p.name}>
                <img className="keep__img" src={I(p.img)} alt={p.name} />
                <ul className="fcard__colors">
                  {p.colors.map((c) => (
                    <li key={c} style={{ background: c }} />
                  ))}
                </ul>
                <h3>{p.name}</h3>
                <p className="keep__desc">{p.desc}</p>
                <p className="keep__price">{p.price}</p>
                {p.current ? <p className="keep__current">Currently viewing</p> : <CtaButton label="Learn more" kind="primary" small to="/iphone" />}
                <CtaButton label="Buy" kind="link" />
                <hr />
                <p className="keep__size">{p.size}</p>
                <p className="keep__small">Super Retina XDR display</p>
                <img className="keep__icon" src={I(p.cam)} alt="" />
                {p.camText.map((t, i) => (
                  <p className="keep__small" key={i}>
                    {t}
                  </p>
                ))}
                <img className="keep__icon" src={I('chip_a19pro__dl5c872ho8a6_large.png')} alt="" />
                <p className="keep__small">A19 Pro chip</p>
                <p className="keep__small">{p.gpu}</p>
                <img className="keep__icon" src={I('battery__fnlwe1uwg66a_large.png')} alt="" />
                <p className="keep__small">{p.batt}</p>
                <img className="keep__icon" src={I('apple_intelligence__gfq323skfre6_large.png')} alt="" />
                <p className="keep__small">Apple Intelligence</p>
              </div>
            ))}
          </Reveal>
          <div className="i17-center">
            <a className="i17-pill i17-pill--light" href="#" onClick={(e) => e.preventDefault()}>
              Compare all iPhone models <span aria-hidden="true">›</span>
            </a>
          </div>
        </section>

        <section className="env">
          <Reveal className="i17-headrow env__head">
            <h2 className="pp-h2">iPhone 17 Pro and the environment.</h2>
          </Reveal>
          <Reveal className="env__cards" stagger={110}>
            {[
              ['icon_recycling__d1yump0sn0q6_large.png', '#7d5ce5', <>Made with <span>30% recycled material</span> by weight.</>],
              ['icon_electricity__g375xjdobj6m_large.png', '#e35d0c', <>Manufactured with <span>40% renewable electricity.</span></>],
              ['icon_package__cnii97k1pwmu_large.png', '#139a9b', <>Ships in compact packaging for <span>25% more units</span> per trip.</>],
            ].map(([icon, c, t], i) => (
              <article className="env__card stagger-item" key={i} style={{ '--c': c } as React.CSSProperties}>
                <img src={I(icon as string)} alt="" />
                <p>{t}</p>
              </article>
            ))}
          </Reveal>
          <Reveal as="h2" className="pp-h2 env__values">
            Our values lead the way.
          </Reveal>
          <Reveal className="env__cards" stagger={110}>
            {[
              ['icon_environment__fe2ozzozpxqq_large.png', 'A plan as innovative as our products.', 'We’re committed to bringing net emissions to zero across our entire carbon footprint by 2030.', 'Learn more about environment'],
              ['icon_privacy__byhjm7fsdx6u_large.png', 'Privacy. That’s Apple.', 'Privacy is a fundamental human right. Every product and service is designed to help keep your data safe and secure.', 'Learn more about privacy'],
              ['icon_accessibility__ebj7m0q7xf8m_large.png', 'Innovation that’s accessible by design.', 'Our products and services are designed for everyone, with built-in features to help you do what you love, your way.', 'Learn more about accessibility'],
            ].map(([icon, t, d, l]) => (
              <article className="env__card env__card--value stagger-item" key={t}>
                <img src={I(icon)} alt="" />
                <h3>{t}</h3>
                <p>{d}</p>
                <CtaButton label={l} kind="link" />
              </article>
            ))}
          </Reveal>
        </section>

        <Directory
          title="iPhone"
          cols={[
            { label: 'Explore iPhone', big: true, links: [{ label: 'Explore All iPhone', to: '/iphone' }, 'iPhone 17 Pro', 'iPhone Air', 'iPhone 17', 'iPhone 17e', 'iPhone 16'], extra: ['Compare iPhone', 'Switch from Android'] },
            { label: 'Shop iPhone', links: [{ label: 'Shop iPhone', to: '/store' }, { label: 'iPhone Accessories', to: '/accessories' }, 'Apple Trade In', 'Carrier Deals at Apple', 'Financing', 'Personal Setup'] },
            { label: 'More from iPhone', links: [{ label: 'iPhone Support', to: '/support' }, 'AppleCare', 'iOS 26', 'Apple Intelligence', 'Apps by Apple', 'iPhone Privacy', 'Better with Mac', 'iCloud+', 'Wallet, Pay, Card', 'Siri'] },
          ]}
        />
        <Footnotes
          items={[
            '* Financing available to qualified customers, subject to credit approval and credit limit, and requires you to select Citizens One Apple iPhone Payments or Apple Card Monthly Installments (ACMI) as your payment type at checkout at Apple.',
            '** Apple Card Monthly Installments (ACMI) is a 0% APR payment option that is only available if you select it at checkout in the U.S.',
            '1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device.',
            '2. Apple Intelligence is available in beta. Some features may not be available in all regions or languages.',
            '11. Battery life varies by use and configuration.',
          ]}
        />
      </div>

      <DetailModal content={modal} onClose={closeModal} />
    </div>
  )
}
