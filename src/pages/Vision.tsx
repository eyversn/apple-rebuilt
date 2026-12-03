import { useRef, useState, type ReactNode } from 'react'
import { Carousel, CtaButton, Footnotes } from '../components/kit'
import { CountUp, Reveal, Scene } from '../lib/motion'
import './Vision.css'
import { asset } from '../lib/asset'
import { prefersReducedMotion, useScrollProgress } from '../lib/hooks'

const V = (f: string) => asset('apple.com-vision', `assets/${f}`)

type Card = [img: string, lead: string, rest: string]

/** Capítulo: foto a sangre con movimiento lento, texto y carrusel de tarjetas. */
function Chapter({ id, title, hero, text, link, cards, dark = false }: { id: string; title: string; hero: string; text: string; link?: string; cards: Card[]; dark?: boolean }) {
  const [playing, setPlaying] = useState(!prefersReducedMotion())
  return (
    <section className={`vchap ${dark ? 'vchap--dark on-dark' : ''}`} id={id}>
      <Reveal as="h2" className="vchap__title">
        {title}
      </Reveal>
      <Scene className={`vchap__hero ${playing ? 'is-playing' : ''}`}>
        <img src={V(hero)} alt="" />
        <button className="vplay" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pausar' : 'Reproducir'}>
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
      <Reveal className="vchap__copy">
        <p>{text}</p>
        {link && <CtaButton label={link} kind="link" />}
      </Reveal>
      <Reveal variant="fade">
        <Carousel label={title}>
          {cards.map(([img, lead, rest]) => (
            <figure className="vcard" key={lead}>
              <div className="vcard__img">
                <img src={V(img)} alt="" loading="lazy" />
              </div>
              <figcaption>
                <b>{lead}</b> {rest}
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}

/** Frase que pasa de gris a negro cuando llega al centro de la pantalla. */
function Statement({ children }: { children: ReactNode }) {
  return <Reveal className="vstate__line">{children}</Reveal>
}

const PARTS = ['parts_0000__b5n7ez3p2seq_large.png', 'parts_0002__fspgzjetnpm6_large.png', 'parts_0003__cneophpf8hw2_large.png', 'parts_0004__fq0enfas7sia_large.png', 'parts_0006__enypileapsa6_large.png', 'parts_0007__b95s4g085uuu_large.png']

/** Vista despiezada: cada tramo de scroll muestra un fotograma. */
function ExplodedView() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, true)
  return (
    <div className="parts" ref={ref}>
      <div className="parts__sticky">
        <div className="parts__stage">
          {PARTS.map((p, i) => (
            <img key={p} src={V(p)} alt={i === 0 ? 'Apple Vision Pro despiezado' : ''} style={{ '--i': i, '--n': PARTS.length } as React.CSSProperties} />
          ))}
        </div>
        <p className="parts__caption">Over 5,000 patents in a single device.</p>
      </div>
    </div>
  )
}

const SENSORS = [
  { id: 'all', label: 'All sensors', img: 'sensors_all__dp0a8e4y4u4i_large.jpg' },
  { id: 'mapping', label: 'Spatial mapping', img: 'sensors_mapping__3hn0pwmp7v6e_large.jpg' },
  { id: 'tracking', label: 'Hand tracking', img: 'sensors_tracking__dssyfpe9tc66_large.jpg' },
  { id: 'video', label: 'Video passthrough', img: 'sensors_video__b8xghearfs76_large.jpg' },
  { id: 'off', label: 'Off', img: 'sensors_off__cfzcmow4c3f6_large.jpg' },
]

export default function Vision() {
  const [sensor, setSensor] = useState('all')
  const [eyes, setEyes] = useState(true)

  return (
    <div className="vision page-enter">
      <div className="vnav">
        <span className="vnav__title">Apple Vision Pro</span>
        <nav>
          <a href="#overview" className="is-on">
            Overview
          </a>
          <a href="#tech">Tech Specs</a>
          <a href="#visionos">visionOS</a>
          <CtaButton label="Book a demo" kind="secondary" small />
          <CtaButton label="Buy" kind="primary" small />
        </nav>
      </div>

      <Scene className="vhero" id="overview">
        <Reveal className="vhero__logo" variant="fade" delay={200}>
          <img src={V('apple_vision_pro_logo__ux94yix23r6y_large.png')} alt="Apple Vision Pro" />
        </Reveal>
        <img className="vhero__img" src={V('hero__cvgr5aj1ttsi_large.jpg')} alt="Apple Vision Pro" />
      </Scene>

      <section className="vstate">
        <Statement>Apple Vision Pro seamlessly blends digital content with your physical space.</Statement>
        <Statement>So you can work, watch, relive memories, and connect in ways never before possible.</Statement>
        <Statement>The era of spatial computing is here.</Statement>
      </section>

      <Chapter
        id="entertainment"
        title="Entertainment"
        hero="entertainment_a_startframe__eqosxjbd3xua_large.jpg"
        text="Transform any room into your own personal theater — with more pixels than a 4K TV for each eye. Experience mind-blowing immersion with Spatial Audio and expand movies, shows, and games on a giant screen. Whether you’re on the couch or a long flight, enjoy stunning content anywhere."
        cards={[
          ['immersive_startframe__cnugrn0zk30i_large.jpg', 'Apple Immersive Video', 'is a 180-degree, 3D 8K recording format captured with Spatial Audio — putting you right inside the action.'],
          ['spatial_gallery_startframe__c2d5fzswvfu6_large.jpg', 'Spatial Gallery app', '— an evolving collection of photos, videos, and panoramas curated by Apple.'],
          ['3d_movies__0x5wo07626ae_large.jpg', '3D movies', 'come to life with depth and detail, available in the Apple TV app.'],
          ['multiview__esktpswafj42_large.jpg', 'Multiview', 'lets you watch up to five games at once.'],
          ['environments__dr1soqwwcgq6_large.jpg', 'Environments', 'transform your space into breathtaking landscapes.'],
          ['gaming_startframe__gfsm177e89yu_large.jpg', 'Games', 'feel more immersive than ever with spatial game controller support.'],
          ['travel_mode__ecldu3pcb6gm_large.jpg', 'Travel Mode', 'keeps your content stable on planes.'],
        ]}
      />

      <Chapter
        id="productivity"
        title="Productivity"
        hero="productivity_a_startframe__b78h8iwbcw76_large.jpg"
        text="Apple Vision Pro gives you limitless space to do your best work. Bring your Mac workflows into view on a massive screen. Multitask across apps and organize them any way you like. And write, express yourself, and get things done effortlessly with Apple Intelligence — all with groundbreaking privacy protections."
        link="Learn more about Apple Intelligence"
        cards={[
          ['mac_startframe__ez7om6vgeis2_large.jpg', 'Mac Virtual Display', 'lets you bring your Mac wirelessly into Apple Vision Pro with an expandable, ultrawide screen and rich stereo sound.'],
          ['widgets_startframe__e5k95qxoevue_large.jpg', 'With widgets,', 'you can arrange your favorite information — like Photos, Music, and Calendar — in your space exactly how you want.'],
          ['apple_intelligence__btsvykyvfooi_large.jpg', 'Apple Intelligence', 'helps you write, express yourself, and get things done.'],
          ['image_playground__gauw0i2iwwy2_large.jpg', 'Image Playground', 'creates fun, original images in seconds.'],
          ['apple_at_work__cvknlevmdyy6_large.jpg', 'Apple at Work.', 'Design, collaborate, and train in new ways.'],
          ['familiar_apps_startframe__bd4vu9ussfv6_large.jpg', 'Familiar apps', 'like Notes, Safari, and Keynote are automatically synced with your iPhone, iPad, and Mac.'],
        ]}
      />

      <Chapter
        id="memories"
        title="Photos and videos"
        hero="photos_videos_startframe__dnwwa2e1qys2_large.jpg"
        text="Relive your favorite memories like never before. Spatial photos and videos bring your moments to life with remarkable depth, and turn the 2D photos in your library into spatial scenes."
        cards={[
          ['spatial_photos_startframe__cgqyf9bm8c2u_large.jpg', 'Spatial photos', 'transport you back to the moment with remarkable depth.'],
          ['spatial_videos__zzd227ws8lu6_large.jpg', 'Spatial videos', 'you capture on iPhone come to life on Apple Vision Pro.'],
          ['2d_photo_startframe__efc1oeep47cm_large.jpg', 'Spatial scenes', 'turn your 2D photos into lifelike 3D images.'],
          ['memory_movie__ft1rkxjmgqum_large.jpg', 'Memory movies', 'gather your best moments into a story.'],
          ['3d_content_startframe__baf5refxi45u_large.jpg', '3D content', 'from apps appears right in your room.'],
        ]}
      />

      <Chapter
        id="connection"
        title="Connection"
        hero="connection_startframe__dk2ju081ayqa_large.jpg"
        text="Spatial Personas let you collaborate and share experiences with the people you care about, as if you were in the same room. And EyeSight helps you stay connected with those around you."
        cards={[
          ['persona_startframe__bryzu03w563m_large.jpg', 'Spatial Personas', 'let you feel present with others during FaceTime and SharePlay.'],
          ['shareplay__fqxq1g3bbfmi_large.jpg', 'SharePlay', 'lets you watch, play, and work together.'],
          ['eyesight__fpk4mmfeztme_large.jpg', 'EyeSight', 'reveals your eyes when someone is near.'],
        ]}
      />

      <Chapter
        id="visionos"
        title="visionOS"
        hero="visionos_a_startframe__fp1z3eff98qe_large.jpg"
        text="Built on the foundation of macOS, iOS, and iPadOS, visionOS enables powerful spatial experiences that you navigate naturally using your eyes, hands, and voice. And with visionOS 26, you’ll discover even more magical ways to watch, work, create, and connect."
        link="Learn more about visionOS 26"
        cards={[
          ['eyes_startframe__d4bpz6kcq7iq_large.jpg', 'Your eyes', 'select elements just by looking at them.'],
          ['hands_startframe__d456zaj3uje6_large.jpg', 'Your hands', 'tap, flick, and pinch to navigate.'],
          ['voice_startframe__c0a4vcs48m0y_large.jpg', 'Your voice', 'dictates text and asks Siri.'],
          ['apps__fx9t3jilcqqi_large.jpg', 'Over 3,000 apps', '— games, sports, fashion, business — it’s all here.'],
          ['mindfulness_startframe__c070kjbtkqky_large.jpg', 'Mindfulness', 'helps you take a moment to breathe.'],
          ['app_store__ge30nsef8xui_large.jpg', 'The App Store', 'is full of spatial experiences.'],
        ]}
      />

      <section className="vclose">
        <Reveal as="h2" className="vchap__title">
          Take a closer look.
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Diseño de Apple Vision Pro">
            {(
              [
                ['design_innovation_startframe__4mig33ckaf6y_large.jpg', 'Apple Vision Pro', 'is the result of decades of high-performance, mobile, and wearable device innovation. Its advanced technology and elegant form deliver an amazing experience every time you put it on.'],
                ['dual_knit_band__cuhpalc1t9ea_large.jpg', 'The new Dual Knit Band', 'combines soft, breathable knit with a dual-strap design, so you can stay immersed in your favorite content longer.'],
                ['headband_startframe__dd6bzq5p6lqq_large.jpg', 'The Solo Knit Band', 'is knitted as a single piece to provide cushioning, breathability, and stretch.'],
                ['light_seal_startframe__edlebmd6r1aq_large.jpg', 'The Light Seal', 'gently flexes to conform to your face, delivering a precise fit.'],
                ['optical_inserts__dlbxctpips66_large.jpg', 'ZEISS Optical Inserts', 'attach magnetically if you wear glasses.'],
                ['top_button__btvsc4mfgcb6_large.jpg', 'The top button and Digital Crown', 'let you capture spatial content and control immersion.'],
              ] as Card[]
            ).map(([img, lead, rest]) => (
              <figure className="vcard" key={lead}>
                <div className="vcard__img vcard__img--gray">
                  <img src={V(img)} alt="" loading="lazy" />
                </div>
                <figcaption>
                  <b>{lead}</b> {rest}
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </Reveal>
      </section>

      {/* Tecnología (oscuro) */}
      <section className="vtech on-dark" id="tech">
        <Reveal className="vtech__intro" stagger={110}>
          <p className="vtech__eyebrow stagger-item">Technology</p>
          <h2 className="stagger-item">
            Pioneering technology.
            <br />
            Phenomenal performance.
          </h2>
        </Reveal>

        <ExplodedView />

        <Reveal className="vstats" stagger={120}>
          <p className="stagger-item">
            Up to
            <strong>
              <CountUp to={120} suffix="Hz" />
            </strong>
            refresh rates
          </p>
          <p className="stagger-item">
            <strong>
              <CountUp to={10} suffix="%" />
            </strong>
            more pixels<sup>11</sup>
          </p>
          <p className="stagger-item">
            Up to
            <strong>
              <CountUp to={2.5} decimals={1} suffix=" hrs" />
            </strong>
            video playback<sup>1</sup>
          </p>
        </Reveal>

        <div className="vaudio">
          <Reveal variant="scale">
            <img src={V('spatial_audio_startframe__dl2iakzba36u_large.jpg')} alt="" />
          </Reveal>
          <Reveal className="vaudio__copy" variant="right">
            <h3>Our most advanced Spatial Audio system ever.</h3>
            <p>
              Dual-driver audio pods positioned next to each ear deliver personalized sound while letting you hear what’s around you. <b>Spatial Audio</b> makes sounds feel like they’re coming from your surroundings. Audio ray tracing analyzes your room’s acoustic properties to adapt and match sound to your space.
            </p>
          </Reveal>
        </div>

        <div className="veyes">
          <Reveal className="veyes__stage" variant="scale">
            <img src={V('eye_tracking_off__fx6m2dj3mlqq_large.jpg')} alt="" />
            <img src={V('eye_tracking_on__ln11reqs6mi6_large.jpg')} alt="Sistema de seguimiento ocular" className={eyes ? 'is-on' : ''} />
          </Reveal>
          <Reveal className="veyes__copy">
            <h3>Responsive, precision eye tracking.</h3>
            <p>
              A high-performance eye-tracking system of <b>LEDs</b> and <b>infrared cameras</b> projects invisible light patterns onto each eye. This advanced system provides ultraprecise input, so you can accurately select elements just by looking at them.
            </p>
            <button className="vtoggle" onClick={() => setEyes((e) => !e)} aria-pressed={eyes}>
              {eyes ? 'Hide' : 'Show'} the eye-tracking system
            </button>
          </Reveal>
        </div>

        <div className="vsensors">
          <Reveal as="h3" className="vsensors__title">
            A dozen cameras and sensors. One seamless view.
          </Reveal>
          <Reveal className="vsensors__stage" variant="fade">
            {SENSORS.map((s) => (
              <img key={s.id} src={V(s.img)} alt="" className={s.id === sensor ? 'is-on' : ''} />
            ))}
          </Reveal>
          <div className="vsensors__tabs" role="tablist">
            {SENSORS.map((s) => (
              <button key={s.id} role="tab" aria-selected={s.id === sensor} className={s.id === sensor ? 'is-on' : ''} onClick={() => setSensor(s.id)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <Reveal variant="fade">
          <Carousel label="Rendimiento">
            {(
              [
                ['chip__wemzm828a76q_large.jpg', 'The M5 chip', 'supercharges Apple Vision Pro to deliver the best spatial experiences yet — including faster load times and up to 2x faster AI workloads.¹²'],
                ['thermal__e2wndin6tdaq_large.jpg', 'A specially designed thermal system', 'gently moves air through Apple Vision Pro, so it can deliver phenomenal performance while remaining cool and quiet.'],
                ['battery__cjkato9jqdjm_large.jpg', 'The battery', 'provides up to 2.5 hours of video playback.'],
                ['ir__ced7gwl3l1te_large.jpg', 'Infrared illuminators', 'help track your hands even in low light.'],
                ['camera_sensor_data__ed5zeclvc7qu_large.jpg', 'Camera and sensor data', 'is processed on device to protect your privacy.'],
              ] as Card[]
            ).map(([img, lead, rest]) => (
              <figure className="vcard vcard--dark" key={lead}>
                <div className="vcard__img">
                  <img src={V(img)} alt="" loading="lazy" />
                </div>
                <figcaption>
                  <b>{lead}</b> {rest}
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </Reveal>
      </section>

      {/* Valores */}
      <section className="vvalues">
        <Reveal className="vtech__intro vtech__intro--light" stagger={110}>
          <p className="vtech__eyebrow stagger-item">Values</p>
          <h2 className="stagger-item">
            Designed to make
            <br />a difference.
          </h2>
          <p className="vvalues__lead stagger-item">
            <b>Our values lead the way.</b> Apple Vision Pro was designed to help protect your privacy and keep you in control of your data. Its built-in accessibility features are designed to work the way you do.
          </p>
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Valores">
            {(
              [
                ['eye_input_startframe__csxoocg1wu82_large.jpg', 'Optic ID', 'uses the uniqueness of your iris to unlock Apple Vision Pro.'],
                ['accessibility__fkae0052zl26_large.jpg', 'Accessibility features', 'let you navigate with your eyes, hands, voice, or a combination.'],
                ['siri__bb6p4jhfelki_large.jpg', 'Siri', 'opens apps, plays media, and more.'],
                ['guest_user__b4tnut5kxieu_large.jpg', 'Guest User', 'lets others try Apple Vision Pro without accessing your data.'],
                ['recycled__yesh19ceo6au_large.jpg', 'Recycled materials', 'are used throughout the device.'],
                ['magic_keyboard__kes6sc8k5puq_large.jpg', 'Magic Keyboard', 'and other accessories work seamlessly.'],
              ] as Card[]
            ).map(([img, lead, rest]) => (
              <figure className="vcard vcard--tall" key={lead}>
                <div className="vcard__img">
                  <img src={V(img)} alt="" loading="lazy" />
                </div>
                <figcaption>
                  <b>{lead}</b> {rest}
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </Reveal>
      </section>

      <section className="vdev">
        <Reveal stagger={110}>
          <img className="stagger-item" src={V('developers__bxrd1uafspsi_large.png')} alt="" />
          <h2 className="stagger-item">
            An exciting new platform.
            <br />A world of new opportunities
            <br />
            for developers.
          </h2>
          <p className="stagger-item">The opportunities for what developers can dream up and build for Apple Vision Pro are endless. And with familiar tools and frameworks like Xcode, SwiftUI, RealityKit, and ARKit, as well as support for Unity and the 3D-content preparation app Reality Composer Pro, developers have everything they need to create amazing spatial experiences.</p>
          <span className="stagger-item">
            <CtaButton label="Learn more about developing for visionOS ↗" kind="link" />
          </span>
        </Reveal>
      </section>

      <Footnotes
        items={[
          '1. Testing conducted by Apple using preproduction Apple Vision Pro (M5) units and software. Battery life depends on device settings, usage, and many other factors.',
          '2. Valid prescription required. Not all prescriptions are supported. Vision correction accessories are sold separately.',
          '8. Apple Intelligence is available in beta. Some features may not be available in all regions or languages.',
          '11. Compared with Apple Vision Pro (M2).',
          '12. Testing conducted by Apple using preproduction Apple Vision Pro (M5) and production Apple Vision Pro (M2) units.',
        ]}
      />
    </div>
  )
}
