import { useEffect, useState } from 'react'
import { Carousel, ChapterNav, CtaButton, CtaRow, Footnotes } from '../components/kit'
import { Reveal } from '../lib/motion'
import '../styles/product.css'
import './TVHome.css'
import { asset } from '../lib/asset'
import { prefersReducedMotion } from '../lib/hooks'

const T = (f: string) => asset('apple.com-tv-home', `assets/${f}`)

const SERVICES = [
  { logo: 'tv_logo__c9us0ycw724i_large_2x.png', name: 'Apple TV', text: 'Stream award-winning Apple Originals on every screen.', cta: 'Try it free²', screen: 'apple_experience_full_tv_new__59hf5e3ge9ue_small_2x.png' },
  { logo: 'apple_music_logo__fysswdp9i4yi_large_2x.png', name: 'Apple Music', text: 'All music. Highest audio quality. Zero ads.', cta: 'Try it free³', screen: 'apple_experience_full_music_new__eagu8vpv27qu_small_2x.png' },
  { logo: 'apple_arcade_logo__fkj0u4ziuguy_large_2x.png', name: 'Apple Arcade', text: 'Best collection of mobile games for every player.', cta: 'Get started', screen: 'apple_experience_full_arcade_new__emjurac0ptiu_small_2x.png' },
  { logo: 'fitness_plus_logo__ejje682nywae_large_2x.png', name: 'Apple Fitness+', text: 'From HIIT to Meditation, there’s something for everyone.', cta: 'Try it free⁴', screen: 'apple_experience_full_fitness_new__ftbqbnhkyoia_small_2x.png' },
]

const SMART = [
  { title: 'Easily control your home from anywhere with your favorite devices.', link: 'Learn more about the Home app', img: 'smart_control__dsa6v8m1pp0m_large_2x.jpg' },
  { title: 'Seamlessly connected entertainment in every room.', link: 'Learn more about HomePod', img: 'smart_connect__d8o6agoqfh0m_large_2x.jpg' },
  { title: 'Run it all with your voice.', link: 'Learn more about Siri', siri: true },
  { title: 'All with the security and privacy of Apple.', link: 'Learn more about privacy', img: 'security_and_privacy__bzlguj2x29jm_large_2x.jpg' },
]

const ACCESSORIES = [
  { title: 'Lighting', text: 'Put your routine on a timer. Or set the mood with bulbs and switches.', link: 'Shop Lights & Bulbs, Outlets, and Switches', img: 'lighting__bwpnaru6q1w2_large_2x.jpg', product: 'Nanoleaf A19 Bulb' },
  { title: 'Security', text: 'Keep an eye on what matters most with cameras, doorbells, and more.', link: 'Shop Cameras and Sensors', img: 'security__dbctk5zp4gcy_large_2x.jpg', product: 'Logitech Circle View Wired Doorbell' },
  { title: 'Comfort', text: 'Turn up the heat or keep your cool with temperature controls and fans.', link: 'Shop Thermostats', img: 'comfort__bnwbuouyz10i_large_2x.jpg', product: 'ecobee Smart Thermostat Premium with Siri and Built-In Air Quality Monitor' },
  { title: 'Entry', text: 'Unlock more ways to access your home.', link: 'Shop Sensors and Locks', img: 'entry__bfom4g78kbg2_large_2x.jpg', product: 'Level Lock+ with Home Key' },
]

export default function TVHome() {
  const [screen, setScreen] = useState(0)
  const [playing, setPlaying] = useState(!prefersReducedMotion())

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setScreen((s) => (s + 1) % SERVICES.length), 3800)
    return () => window.clearInterval(id)
  }, [playing])

  return (
    <div className="pp tvh page-enter">
      <ChapterNav
        items={[
          { label: 'Apple TV 4K', icon: T('apple_tv4k_fill_light__b2wtl9srjwb6_large.svg') },
          { label: 'Apple TV app', icon: T('apple_tv_app_light__f6s7yq5zej2a_large.svg') },
          { label: 'Apple TV', icon: T('apple_tv_light__0ptzzvnvlb6i_large.svg'), to: '/entertainment' },
          { label: 'HomePod', icon: T('homepod_light__b9tveb5xovhy_large.svg') },
          { label: 'HomePod mini', icon: T('homepodmini_light__genrqjukfl26_large.svg') },
          { label: 'Home app', icon: T('homekit_light__bu42vvqsjaj6_large.svg') },
          { label: 'Accessories', icon: T('home_accessories_light__eu5v1y6592eu_large.svg'), to: '/accessories' },
        ]}
      />

      <div className="tvh-grid">
        <Reveal as="article" className="tvh-tile tvh-tile--dark on-dark">
          <p className="tvh-tile__eyebrow">HomePod</p>
          <h2>Profound sound.</h2>
          <p className="tvh-tile__price">$299</p>
          <CtaRow ctas={[{ label: 'Buy', small: true }, { label: 'Learn more', kind: 'link' }]} />
          <img src={T('homepod__eam53jjm772a_large_2x.jpg')} alt="HomePod" loading="lazy" />
        </Reveal>
        <Reveal as="article" className="tvh-tile" delay={100}>
          <p className="tvh-tile__eyebrow">HomePod mini</p>
          <h2>
            Surprising sound for
            <br />
            its size.
          </h2>
          <p className="tvh-tile__price">$99</p>
          <CtaRow ctas={[{ label: 'Buy', small: true }, { label: 'Learn more', kind: 'link' }]} />
          <img src={T('room_filling_sound__zagu3551kwyi_large_2x.jpg')} alt="HomePod mini de colores" loading="lazy" />
        </Reveal>
        <Reveal as="article" className="tvh-tile">
          <img className="tvh-tile__logo" src={T('apple_tv_4k_logo__vyjj7uki3tui_large_2x.png')} alt="Apple TV 4K" />
          <h2>
            The Apple experience.
            <br />
            Cinematic in every sense.
          </h2>
          <p className="tvh-tile__price">Starting at $129</p>
          <CtaRow ctas={[{ label: 'Buy', small: true }, { label: 'Learn more', kind: 'link' }]} />
          <img src={T('apple_tv_4k__b30wcqp0pdle_large_2x.jpg')} alt="Apple TV 4K y Siri Remote" loading="lazy" />
        </Reveal>
        <Reveal as="article" className="tvh-tile" delay={100}>
          <img className="tvh-tile__icon" src={T('home_icon__9u57pp0qahea_large_2x.png')} alt="" />
          <p className="tvh-tile__eyebrow">Home app</p>
          <h2>
            The foundation
            <br />
            for a smarter home.
          </h2>
          <CtaRow ctas={[{ label: 'Learn more', kind: 'link' }]} />
          <img src={T('homeapp__cpc1k972xys2_large_2x.jpg')} alt="App Casa en el iPhone" loading="lazy" />
        </Reveal>
      </div>

      <section className="tvh-sec">
        <Reveal as="h2" className="pp-h2 tvh-center">
          Every reason to turn your house
          <br />
          into a smart home.
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Casa inteligente">
            {SMART.map((s) => (
              <article className="tvh-card" key={s.title}>
                <h3>{s.title}</h3>
                <CtaButton label={s.link} kind="link" />
                {s.siri ? (
                  <div className="siri" aria-hidden="true">
                    <span>Hey Siri, turn</span>
                    <span>off the lights</span>
                  </div>
                ) : (
                  <img src={T(s.img!)} alt="" loading="lazy" />
                )}
              </article>
            ))}
          </Carousel>
        </Reveal>
      </section>

      <section className="tvh-sec">
        <Reveal className="tvh-center">
          <h2 className="pp-h2">
            Accessories. Around your home
            <br />
            and across your devices.
          </h2>
          <CtaButton label="Shop accessories" kind="link" to="/accessories" />
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Accesorios para el hogar">
            {ACCESSORIES.map((a) => (
              <article className="tvh-card tvh-card--acc" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <CtaButton label={a.link} kind="link" />
                <img src={T(a.img)} alt="" loading="lazy" />
                <p className="tvh-card__product">{a.product}</p>
              </article>
            ))}
          </Carousel>
        </Reveal>
      </section>

      {/* Televisor con los servicios que van cambiando */}
      <section className="tvh-sec tvh-big">
        <Reveal as="h2" className="pp-h2 tvh-center">
          Watch, sing, play, and work out.
          <br />
          On the big screen.
        </Reveal>
        <Reveal className="tv" variant="scale">
          <div className="tv__screen">
            {SERVICES.map((s, i) => (
              <img key={s.screen} src={T(s.screen)} alt="" className={i === screen ? 'is-on' : ''} />
            ))}
            <button className="tv__pause" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pausar' : 'Reproducir'}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                {playing ? (
                  <>
                    <rect x="4.5" y="4" width="2" height="8" rx="0.8" />
                    <rect x="9.5" y="4" width="2" height="8" rx="0.8" />
                  </>
                ) : (
                  <path d="M5.5 4v8l6.5-4z" />
                )}
              </svg>
            </button>
          </div>
        </Reveal>
        <Reveal className="tvh-services" stagger={90}>
          {SERVICES.map((s, i) => (
            <div className={`tvh-service stagger-item ${i === screen ? 'is-on' : ''}`} key={s.name} onMouseEnter={() => (setScreen(i), setPlaying(false))}>
              <img src={T(s.logo)} alt={s.name} />
              <p>{s.text}</p>
              <CtaButton label={s.cta} kind="primary" small />
              <CtaButton label="Learn more" kind="link" to="/entertainment" />
            </div>
          ))}
        </Reveal>
      </section>

      <section className="tvh-help">
        <Reveal className="tvh-help__grid" stagger={100}>
          {[
            ['icon_large.svg', 'Fast, free delivery', 'Or pick up available items at an Apple Store.', 'Learn more'],
            ['icon_large (1).svg', 'Get help buying', 'Have a question? Call a Specialist or chat online.', 'Contact us'],
          ].map(([icon, t, d, l]) => (
            <div className="stagger-item" key={t}>
              <img src={T(icon)} alt="" />
              <h3>{t}</h3>
              <p>{d}</p>
              <CtaButton label={l} kind="link" />
            </div>
          ))}
        </Reveal>
      </section>

      <Footnotes
        items={[
          '1. Product availability varies by country.',
          '2. New subscribers only. Apple TV subscription does not include third-party branded subscription services or content available for rental or purchase in the Apple TV app. Plan automatically renews until cancelled.',
          '3. New subscribers only. Plan automatically renews until cancelled. Terms apply.',
          '4. Apple Fitness+ requires iPhone 8 or later, or Apple Watch Series 3 or later paired with iPhone 6s or later. Plan automatically renews until cancelled.',
        ]}
      />
    </div>
  )
}
