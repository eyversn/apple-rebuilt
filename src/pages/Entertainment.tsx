import { useState, type ReactNode } from 'react'
import { AppleGlyph, Carousel, ChapterNav, CtaButton, CtaRow, Footnotes } from '../components/kit'
import { Reveal, Scene } from '../lib/motion'
import './Entertainment.css'
import { asset } from '../lib/asset'
import { prefersReducedMotion } from '../lib/hooks'

const E = (f: string) => asset('apple.com-entertainment', `assets/${f}`)
const thumb = (n: number) => E(n === 0 ? '838x472.jpg' : `838x472 (${n}).jpg`)

const SHOWS: [number, string, string][] = [
  [82, 'Foundation', 'Sci-Fi'], [94, 'Monarch: Legacy of Monsters', 'Adventure'], [93, 'The Hunt', 'Thriller'], [92, 'The Last Thing He Told Me', 'Mystery'],
  [72, 'Severance', 'Thriller'], [83, 'Pluribus', 'Sci-Fi'], [78, 'Ted Lasso', 'Comedy'], [80, 'The Morning Show', 'Drama'], [73, 'The Studio', 'Comedy'],
  [59, 'Slow Horses', 'Thriller'], [61, 'Silo', 'Sci-Fi'], [90, 'Shrinking', 'Comedy'], [88, 'Hijack', 'Thriller'], [87, 'F1 The Movie', 'Action'], [95, 'Knife Edge', 'Reality'],
]
const GAMES: [number, string, string][] = [
  [53, 'Sneaky Sasquatch', 'Adventure'], [52, 'Subway Surfers+', 'Action'], [51, 'Solitaire by MobilityWare+', 'Card'], [50, 'Balatro+', 'Card'],
  [57, 'Hello Kitty Island Adventure', 'Adventure'], [55, 'PowerWash Simulator', 'Simulation'], [54, 'SpongeBob: Patty Pursuit 2', 'Platformer'],
  [47, 'Football Manager 26', 'Sports'], [48, 'NBA 2K26 Arcade Edition', 'Sports'], [41, 'Sudoku Simple+', 'Puzzle'], [30, 'Mini Motorways', 'Strategy'],
]
const WORKOUTS: [number, string, string][] = [
  [13, 'Meditation with Jessica', 'Chill Vibes | 5 minutes'], [20, 'Yoga with Jonelle', 'Chill Vibes | 21 minutes'], [19, 'Meditation with Christian', 'Chill Vibes | 10 minutes'],
  [5, 'Cycling with Emily', 'Pure Dance | 20 minutes'], [1, 'Strength with Gregg', 'Upbeat Anthems | 30 minutes'], [3, 'HIIT with Sam', 'Latest Hits | 20 minutes'],
  [8, 'Dance with Ben', 'Pop Hits | 10 minutes'], [11, 'Core with Kim', 'Throwback Hits | 10 minutes'], [16, 'Pilates with Dustin', 'Chill Vibes | 20 minutes'],
]
const PLAYLISTS: [string, string, string][] = [
  ['468x468SC.DN01 (6).jpg', 'A-List Pop', 'Apple Music Pop'], ['468x468SC.DN01 (5).jpg', 'New Music Daily', 'Apple Music'], ['468x468SC.DN01 (4).jpg', 'Alpha Women', 'Apple Music'],
  ['468x468SC.DN01 (3).jpg', 'Today’s Hits', 'Apple Music Hits'], ['468x468SC.DN01 (2).jpg', 'Rap Life', 'Apple Music Hip-Hop'], ['468x468SC.DN01 (1).jpg', '¡Dale Play!', 'Apple Music Latin'],
  ['468x468SC.DN01.jpg', 'Today’s Country', 'Apple Music Country'],
]

type BlockProps = {
  id: string
  hero: string
  chiclet: string
  service: string
  title: ReactNode
  primary: string
  eyebrow?: string
  children: ReactNode
}

/** Bloque de servicio: foto a sangre con zoom lento, texto y su carrusel debajo. */
function ServiceBlock({ id, hero, chiclet, service, title, primary, eyebrow, children }: BlockProps) {
  const [playing, setPlaying] = useState(!prefersReducedMotion())
  return (
    <section className="svc" id={id}>
      <Scene className={`svc__hero on-dark ${playing ? 'is-playing' : ''}`}>
        <img className="svc__bg" src={hero} alt="" />
        <Reveal className="svc__copy" stagger={90}>
          <p className="svc__brand stagger-item">
            <img src={chiclet} alt="" />
            {service}
            <span className="svc__bundle">
              Bundle with <AppleGlyph size={10} />
              One
            </span>
          </p>
          <h2 className="stagger-item">{title}</h2>
          {eyebrow && <p className="svc__eyebrow stagger-item">{eyebrow}</p>}
        </Reveal>
        <Reveal className="svc__ctas" variant="fade" delay={300}>
          <CtaRow ctas={[{ label: primary, kind: 'primary' }, { label: 'Learn more', kind: 'secondary' }]} />
        </Reveal>
        <button className="svc__pause" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pausar' : 'Reproducir'}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {playing ? (
              <>
                <rect x="5" y="4" width="2" height="8" rx="0.8" />
                <rect x="9" y="4" width="2" height="8" rx="0.8" />
              </>
            ) : (
              <path d="M5.5 4v8l6.5-4z" />
            )}
          </svg>
        </button>
      </Scene>
      <Reveal variant="fade">{children}</Reveal>
    </section>
  )
}

function Thumb({ src, title, sub, square = false }: { src: string; title: string; sub: string; square?: boolean }) {
  return (
    <figure className={`thumb ${square ? 'thumb--square' : ''}`}>
      <div className="thumb__img">
        <img src={src} alt={title} loading="lazy" />
      </div>
      <figcaption>
        <span>{title}</span>
        <small>{sub}</small>
      </figcaption>
    </figure>
  )
}

export default function Entertainment() {
  return (
    <div className="ent-page page-enter">
      <div className="ent-top on-dark">
        <ChapterNav
          dark
          items={[
            { label: 'Apple One', icon: E('apple_one_dark__eu2pb1ea55g2_large.svg') },
            { label: 'Apple TV', icon: E('apple_tv_dark__et1u56iokyie_large.svg') },
            { label: 'Apple Music', icon: E('apple_music_dark__bhacur3ulple_large.svg') },
            { label: 'Apple Arcade', icon: E('apple_arcade_dark__ghynnqrgnguq_large.svg') },
            { label: 'Apple Fitness+', icon: E('apple_fitness_dark__b9hxnqzih0ly_large.svg') },
            { label: 'Apple News+', icon: E('apple_news_dark__c48yis7kyhme_large.svg') },
            { label: 'Apple Podcasts', icon: E('podcasts_dark__f2foq4r9qvyy_large.svg') },
            { label: 'Apple Books', icon: E('books_dark__9v2055vsgb6a_large.svg') },
          ]}
        />
        <Reveal className="ent-intro" stagger={120}>
          <h1 className="stagger-item">Meet the A-list of entertainment.</h1>
          <p className="stagger-item">
            Award-winning movies. Binge-worthy shows. Your favorite music mastered in Spatial Audio. The most epic collection of mobile games. And the world’s largest library of 4K Ultra HD fitness content. The best entertainment and experiences live here — only on Apple.
          </p>
          <p className="stagger-item ent-intro__link">
            <a className="tlink" href={`${import.meta.env.BASE_URL}app-store/index.html`}>
              Explore the App Store
            </a>
          </p>
        </Reveal>
        <div className="ent-one">
          <img src={E('logo_apple_one__cftfcy53dtsi_large_2x.png')} alt="Apple One" className="ent-one__logo" />
          <p>Get up to six services in one subscription with Apple One.</p>
          <CtaButton label="Learn more" kind="secondary" />
        </div>
      </div>

      <ServiceBlock id="tv" hero={E('services_tv_startframe__dsqpuhmpr9aq_large.jpg')} chiclet={E('chiclet_apple_tv__e3uyhyy0a4sy_large_2x.png')} service="Apple TV" title={<>Stream award-winning Apple Originals on every screen.</>} primary="Try it free¹" eyebrow="Foundation">
        <Carousel label="Series de Apple TV" paddles={false}>
          {SHOWS.map(([n, t, g]) => (
            <Thumb key={n} src={thumb(n)} title={t} sub={g} />
          ))}
        </Carousel>
      </ServiceBlock>

      <ServiceBlock id="music" hero={E('music_2024_startframe__gkhou3rh32um_large.jpg')} chiclet={E('chiclet_music__czz4szrg9qc2_large_2x.png')} service="Apple Music" title={<>All music. Highest audio quality. Zero ads.²</>} primary="Try it free²">
        <Carousel label="Listas de Apple Music" paddles={false}>
          {PLAYLISTS.map(([f, t, g]) => (
            <Thumb key={f} src={E(f)} title={t} sub={g} square />
          ))}
        </Carousel>
      </ServiceBlock>

      <ServiceBlock id="arcade" hero={E('arcade_startframe_2024__cb6o2uwuqpaq_xlarge.jpg')} chiclet={E('chiclet_arcade__pg8i0s94i322_large_2x.png')} service="Apple Arcade" title={<>The best collection of mobile games, now in the Apple Games app.</>} primary="Get the app">
        <Carousel label="Juegos de Apple Arcade" paddles={false}>
          {GAMES.map(([n, t, g]) => (
            <Thumb key={n} src={thumb(n)} title={t} sub={g} />
          ))}
        </Carousel>
      </ServiceBlock>

      <ServiceBlock id="fitness" hero={E('hero_services_startframe__buktptg7pn36_large.jpg')} chiclet={E('chiclet_activity__glcodp6au92e_large_2x.png')} service="Apple Fitness+" title={<>From Strength to Meditation, there’s something for everyone.</>} primary="Try it free⁴">
        <Carousel label="Entrenamientos de Fitness+" paddles={false}>
          {WORKOUTS.map(([n, t, g]) => (
            <Thumb key={n} src={thumb(n)} title={t} sub={g} />
          ))}
        </Carousel>
      </ServiceBlock>

      <section className="shelf-svc">
        <Reveal className="shelf-svc__head">
          <img src={E('chiclet_news__ftl0tja5yv2i_large_2x.png')} alt="" />
          <div>
            <h2>Apple News+</h2>
            <p>Hundreds of top magazines and leading newspapers. All in one app.</p>
          </div>
          <CtaButton label="Try it free" kind="link" />
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Revistas de Apple News+" paddles={false}>
            {Array.from({ length: 20 }, (_, i) => (
              <img key={i} className="cover cover--mag" src={E(i === 0 ? 'small_1x.jpg' : `small_1x (${i}).jpg`)} alt="" loading="lazy" />
            ))}
          </Carousel>
        </Reveal>
      </section>

      <section className="shelf-svc">
        <Reveal className="shelf-svc__head">
          <img src={E('podcast_icon__gdo1h9k9z8uy_large_2x.png')} alt="" />
          <div>
            <h2>Apple Podcasts</h2>
            <p>Millions of shows. Something for every mood and moment.</p>
          </div>
          <CtaButton label="Listen now" kind="link" />
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Podcasts" paddles={false}>
            {Array.from({ length: 14 }, (_, i) => (
              <img key={i} className="cover" src={E(`468x468bb (${i + 1}).jpg`)} alt="" loading="lazy" />
            ))}
          </Carousel>
        </Reveal>
      </section>

      <section className="shelf-svc">
        <Reveal className="shelf-svc__head">
          <img src={E('books_icon__ctwa61h6638m_large_2x.png')} alt="" />
          <div>
            <h2>Apple Books</h2>
            <p>Bestsellers, new releases, and audiobooks you can’t put down.</p>
          </div>
          <CtaButton label="Start reading" kind="link" />
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Libros" paddles={false}>
            {Array.from({ length: 14 }, (_, i) => (
              <img key={i} className="cover cover--book" src={E(i === 0 ? '600x600bb.jpg' : `600x600bb (${i}).jpg`)} alt="" loading="lazy" />
            ))}
          </Carousel>
        </Reveal>
      </section>

      <section className="one">
        <Reveal className="one__copy" variant="left">
          <img src={E('apple_services_apple_one__b80olquewa2u_large.png')} alt="Apple One" className="one__logo" />
          <h2>Bundle up to six Apple services and enjoy more for less.</h2>
          <div className="cta-row">
            <CtaButton label="Try Apple One free⁶" kind="dark" small />
            <CtaButton label="Learn more" kind="secondary" small />
          </div>
        </Reveal>
        <Reveal className="one__logos" variant="fade">
          <img src={E('apple_services_logos__egjjf8y4n4sy_large_2x.png')} alt="Music, Fitness+, TV, News+, Arcade e iCloud+" />
        </Reveal>
      </section>

      <Footnotes
        items={[
          '1. New subscribers only. Apple TV subscription does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app. Plan automatically renews until cancelled.',
          '2. New subscribers only. Plan automatically renews until cancelled. Restrictions and other terms apply.',
          '4. Apple Fitness+ requires iPhone 8 or later, or Apple Watch Series 3 or later. Plan automatically renews until cancelled.',
          '6. New subscribers only. Apple One plan automatically renews after trial until cancelled.',
        ]}
      />
    </div>
  )
}
