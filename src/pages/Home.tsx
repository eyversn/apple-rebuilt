import { useState } from 'react'
import VideoModal from '../components/VideoModal'
import { Carousel, CtaButton, CtaRow, Footnotes, Hero, ServiceMark, Tile } from '../components/kit'
import { Reveal } from '../lib/motion'
import './Home.css'
import { asset } from '../lib/asset'

const A = (f: string) => asset('apple.com', `assets/${f}`)

// img: horizontal para escritorio; tall: vertical para móvil
const SHOWS = [
  { img: '2500x1336sr (8).jpg', tall: '548x992nr (8).jpg', genre: 'Adventure', text: 'New season.', alt: 'Monarch: Legacy of Monsters' },
  { img: '2500x1336sr.jpg', tall: '548x992nr (1).jpg', genre: 'Sci-Fi', text: 'A new original series.', alt: 'Pluribus' },
  { img: '2500x1336sr (4).jpg', tall: '548x992nr (5).jpg', genre: 'Comedy', text: 'New season.', alt: 'Shrinking' },
  { img: '2500x1336sr (1).jpg', tall: '548x992nr.jpg', genre: 'Action', text: 'Now streaming.', alt: 'F1 The Movie' },
  { img: '2500x1336sr (5).jpg', tall: '548x992nr (7).jpg', genre: 'Thriller', text: 'New season.', alt: 'The Last Thing He Told Me' },
  { img: '2500x1336sr (3).jpg', tall: '548x992nr (2).jpg', genre: 'Romance', text: 'A new film.', alt: 'Eternity' },
  { img: '2500x1336sr (2).jpg', tall: '548x992nr (3).jpg', genre: 'Thriller', text: 'New season.', alt: 'Hijack' },
  { img: '2500x1336sr (7).jpg', tall: '548x992nr (4).jpg', genre: 'Sports', text: 'Every match. Live.', alt: 'MLS' },
  { img: '2500x1336sr (6).jpg', tall: '548x992nr (6).jpg', genre: 'Sports', text: 'Every race. Live.', alt: 'F1' },
]

type Promo = { service: string; title: string; cta: string; img: string; art?: boolean; bg?: string }
const PROMOS: Promo[] = [
  { service: 'Music', title: 'New Music Daily', cta: 'Listen now', img: '452x452SC.DN01.jpg', art: true, bg: 'linear-gradient(120deg,#d4574b,#c2443f)' },
  { service: 'Fitness+', title: 'Bad Bunny', cta: 'Watch now', img: '834x468 (2).jpg' },
  { service: 'Arcade', title: 'Hello Kitty Island Adventure', cta: 'Play now', img: '834x468 (3).jpg' },
  { service: 'Fitness+', title: 'Core', cta: 'Watch now', img: '834x468 (4).jpg' },
  { service: 'Music', title: 'A-List Pop', cta: 'Listen now', img: '452x452SC.DN01 (1).jpg', art: true, bg: 'linear-gradient(120deg,#2156d8,#1b3fa8)' },
  { service: 'Arcade', title: 'PowerWash Simulator', cta: 'Play now', img: '834x468 (5).jpg' },
  { service: 'Fitness+', title: 'Dance', cta: 'Watch now', img: '834x468 (1).jpg' },
  { service: 'Arcade', title: 'SpongeBob: Patty Pursuit 2', cta: 'Play now', img: '834x468.jpg' },
]

const preorder = (secondary = 'Pre-order') => [
  { label: 'Learn more', kind: 'primary' as const },
  { label: secondary, kind: 'secondary' as const },
]

export default function Home() {
  const [film, setFilm] = useState(false)

  return (
    <div className="home page-enter">
      <VideoModal isOpen={film} onClose={() => setFilm(false)} videoSrc={`${import.meta.env.BASE_URL}videos/macbook-neo.mp4`} poster={A('hero_macbook_neo_startframe__c3wbosdplsya_large.jpg')} />

      <Hero
        className="home-hero"
        title="MacBook Neo"
        sub="Available starting 3.11"
        ctas={[{ label: 'Learn more', to: '/mac' }, { label: 'Pre-order', kind: 'secondary' }]}
        theme="gray"
        effect="none"
        media={
          <div className="home-hero__neo">
            <img src={A('hero_macbook_neo_announce__bby9lpmknpv6_large.jpg')} alt="MacBook Neo sostenida con una mano" />
            <button className="film-btn" onClick={() => setFilm(true)}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4.5 2.8v10.4c0 .6.6.9 1.1.6l8.2-5.2a.7.7 0 0 0 0-1.2L5.6 2.2c-.5-.3-1.1 0-1.1.6Z" />
              </svg>
              Watch the film
            </button>
          </div>
        }
      />

      <Hero
        className="home-hero"
        title="iPhone 17e"
        headline="Feature stacked. Value packed."
        sub="Available starting 3.11"
        ctas={[{ label: 'Learn more', to: '/iphone' }, { label: 'Pre-order', kind: 'secondary' }]}
        theme="gray"
        effect="rise"
        img={A('hero_iphone_17e_preorder__cn2t90t11yoi_large.jpg')}
        imgAlt="iPhone 17e en rosa y negro"
      />

      <Hero
        className="home-hero"
        title="MacBook Pro"
        headline="Now with M5, M5 Pro, and M5 Max."
        sub="New models available starting 3.11"
        ctas={[{ label: 'Learn more', to: '/mac' }, { label: 'Pre-order', kind: 'secondary' }]}
        theme="black"
        effect="zoom"
        img={A('hero_macbook_pro_preorder__b2ydddzj8y4i_large.jpg')}
        imgAlt="MacBook Pro"
      />

      <div className="tile-grid">
        <Tile title="MacBook Air" headline="Now supercharged by M5." note="Available starting 3.11" ctas={preorder()} bg="linear-gradient(180deg,#c4e0f1 0%,#d8ecf7 100%)" img={A('promo_macbook_air_m5_preorder__bpanndgew0s2_large.jpg')} imgAlt="MacBook Air" className="tile--blend" />
        <Tile logo={A('promo_logo_ipad_air__cxpnwthgj5yu_large.png')} logoAlt="iPad Air" headline="Now supercharged by M4." note="Available starting 3.11" ctas={preorder()} bg="linear-gradient(180deg,#9dd4ea 0%,#b4e0f1 100%)" img={A('promo_ipad_air_m4_preorder__fxdk8w5n7uq2_large.jpg')} imgAlt="iPad Air" className="tile--logo tile--blend" />
        <Tile title="Studio Display XDR" headline="Pixel sharpener." note="Available starting 3.11" ctas={preorder()} theme="black" img={A('promo_studio_display_xdr_preorder__gejb47yeg16y_large.jpg')} imgAlt="Studio Display XDR" />
        <Tile title="Studio Display" headline="A sight to be bold." note="Available starting 3.11" ctas={preorder()} theme="gray" img={A('promo_studio_display_preorder__folgfzgb2haq_large.jpg')} imgAlt="Studio Display" />
        <Tile
          logo={A('promo_logo_iphone_tradein__7y3gtai5az66_large.png')}
          logoAlt="Apple Trade In"
          headline={
            <>
              Get up to $195–$685
              <br />
              in credit when you trade in
              <br />
              iPhone 13 or higher.<sup>1</sup>
            </>
          }
          ctas={[{ label: 'Get your estimate' }]}
          theme="gray"
          img={A('promo_iphone_tradein__bugw15ka691e_large.jpg')}
          className="tile--logo"
        />
        <Tile
          title={
            <>
              Any condition
              <br />
              carrier deals are here.
            </>
          }
          headline={
            <>
              Select carriers accept eligible trade-in devices
              <br />
              in any condition. Other offers available.<sup>2</sup>
            </>
          }
          ctas={[{ label: 'Find your deal' }]}
          theme="gray"
          img={A('promo_carrier__e0izvxwqosgi_large.jpg')}
          className="tile--small-head"
        />
      </div>

      <section className="ent">
        <Reveal as="h2" className="ent__title t-headline">
          Endless entertainment.
        </Reveal>

        <Reveal variant="fade">
          <Carousel center autoplay={5000} dots label="Apple TV">
            {SHOWS.map((s) => (
              <figure className="show" key={s.alt}>
                <picture>
                  <source media="(max-width: 734px)" srcSet={A(s.tall)} />
                  <img src={A(s.img)} alt={s.alt} loading="lazy" />
                </picture>
                <figcaption className="show__cap">
                  <CtaButton label="Stream now" kind="primary" />
                  <p>
                    <strong>{s.genre}</strong> · {s.text}
                  </p>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </Reveal>

        <Reveal variant="up" delay={100}>
          <Carousel label="Apple Music, Arcade y Fitness+" dots>
            {PROMOS.map((p) => (
              <article className={`promo ${p.art ? 'promo--art' : ''}`} key={p.title} style={p.bg ? { background: p.bg } : undefined}>
                {p.art ? (
                  <>
                    <img className="promo__art" src={A(p.img)} alt="" loading="lazy" />
                    <p className="promo__mid">{p.title}</p>
                  </>
                ) : (
                  <img className="promo__bg" src={A(p.img)} alt="" loading="lazy" />
                )}
                <ServiceMark name={p.service} size={14} />
                <div className="promo__foot">
                  {!p.art && <p>{p.title}</p>}
                  <CtaRow ctas={[{ label: p.cta, kind: 'secondary', small: true }]} className="promo__cta" />
                </div>
              </article>
            ))}
          </Carousel>
        </Reveal>
      </section>

      <Footnotes
        items={[
          '1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit. You must be at least the age of majority to be eligible to trade in for credit or for an Apple Gift Card. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made.',
          '2. Carrier deals are available for a limited time on qualifying plans and require activation. Monthly pricing reflects net payment after carrier credits applied over the term of the installment plan. Taxes and fees may apply.',
          'A subscription is required for Apple Arcade, Apple Fitness+, Apple Music, and Apple TV.',
          'Features are subject to change. Some features, applications, and services may not be available in all regions or all languages.',
        ]}
      />
    </div>
  )
}
