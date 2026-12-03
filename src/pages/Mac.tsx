import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Carousel, ChapterNav, CtaButton, Footnotes, MediaCard } from '../components/kit'
import { Reveal } from '../lib/motion'
import '../styles/product.css'
import { asset } from '../lib/asset'

const M = (f: string) => asset('apple.com-mac', `assets/${f}`)

const CHAPTERS = [
  { label: 'MacBook Neo', icon: M('nav_mbn_fcdfdf35f_2x.png'), isNew: true, to: '/mac/buy-macbook-neo' },
  { label: 'MacBook Air', icon: M('nav_mba_8e00b3bdd_2x.png'), isNew: true },
  { label: 'MacBook Pro', icon: M('nav_mbp_0b36bc863_2x.png'), isNew: true },
  { label: 'iMac', icon: M('nav_imac_24_fbf85926c_2x.png') },
  { label: 'Mac mini', icon: M('nav_mac_mini_f628f615d_2x.png') },
  { label: 'Mac Studio', icon: M('nav_mac_studio_fc7bb80c1_2x.png') },
  { label: 'Mac Pro', icon: M('nav_mac_pro_7e9b98df7_2x.png') },
  { label: 'Compare', icon: M('nav_compare_5c5c25766_2x.png') },
  { label: 'Displays', icon: M('nav_displays_e08c5b904_2x.png'), isNew: true },
  { label: 'Accessories', icon: M('nav_accessories_c3e74ad3c_2x.png'), to: '/accessories' },
  { label: 'Tahoe', icon: M('nav_macos_45089b8c1_2x.png') },
  { label: 'Shop Mac', icon: M('nav_shop_mac_180ba8818_2x.png'), to: '/store' },
]

type Cat = 'all' | 'laptops' | 'desktops' | 'displays'
const FAMILY: { cat: Exclude<Cat, 'all'>; isNew?: boolean; name: string; desc: string; img: string; colors: string[]; price: string; to?: string }[] = [
  { cat: 'laptops', isNew: true, name: 'MacBook Neo', desc: 'All the magic of Mac at a surprising price.', img: 'mbn_0cd16ed14_2x.jpg', colors: ['#e3e4e6', '#e8c7c9', '#e3e08a', '#4b5674'], price: 'From $599', to: '/mac/buy-macbook-neo' },
  { cat: 'laptops', isNew: true, name: 'MacBook Air 13” and 15”', desc: 'Strikingly thin and fast so you can work, play, or create anywhere.', img: 'mba_13_15_286f55670_2x.jpg', colors: ['#c2d4e0', '#e3e4e6', '#e8e0d4', '#2e3642'], price: 'From $1099' },
  { cat: 'laptops', isNew: true, name: 'MacBook Pro 14” and 16”', desc: 'The most advanced Mac laptops for demanding workflows.', img: 'mbp_14_16_028335cc2_2x.jpg', colors: ['#2e2c2e', '#e3e4e6'], price: 'From $1699' },
  { cat: 'desktops', name: 'iMac', desc: 'A stunning all-in-one desktop for creativity and productivity.', img: 'imac_24_664024e20_2x.jpg', colors: ['blue', 'purple', 'pink', 'orange', 'yellow', 'green'], price: 'From $1299' },
  { cat: 'desktops', name: 'Mac mini', desc: 'The mini-est, most affordable Mac with mighty performance.', img: 'mac_mini_3a6756873_2x.jpg', colors: [], price: 'From $599' },
  { cat: 'desktops', name: 'Mac Studio', desc: 'Powerful performance and extensive connectivity for pro workflows.', img: 'mac_studio_e072659cc_2x.jpg', colors: [], price: 'From $1999' },
  { cat: 'desktops', name: 'Mac Pro', desc: 'A pro workstation with PCIe expansion for demanding workflows.', img: 'mac_pro_f417666cf_2x.jpg', colors: [], price: 'From $6999' },
  { cat: 'displays', isNew: true, name: 'Studio Display', desc: 'The 27-inch 5K Retina display pairs beautifully with any Mac.', img: 'studio_display_7963c35c4_2x.jpg', colors: [], price: 'From $1599' },
  { cat: 'displays', isNew: true, name: 'Studio Display XDR', desc: 'Pixel sharpener. Brightness that goes beyond.', img: 'studio_display_xdr_a684a5970_2x.jpg', colors: [], price: 'From $4999' },
]
const TABS: { id: Cat; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'desktops', label: 'Desktops' },
  { id: 'displays', label: 'Displays' },
]

const DISCOVER = [
  { eyebrow: 'Performance and Battery Life', title: 'Go fast. Go far.', img: 'fc_performance_694dcddce_2x.jpg', dark: true },
  { eyebrow: 'Built for AI', title: 'Intelligence and security, built right in.', img: 'fc_intelligence_789c458fb_2x.jpg', dark: true },
  { eyebrow: 'macOS and Apple Intelligence', title: 'Easy to use. Easy to love.', img: 'fc_macos_310b3e6a0_2x.jpg', dark: false },
  { eyebrow: 'Mac + iPhone', title: 'Dream team.', img: 'fc_iphone_1a4c9f1e5_2x.jpg', dark: false },
  { eyebrow: 'Compatibility', title: 'Mac runs your favorite apps.', img: 'fc_compatibility_e94c0f8a8_2x.jpg', dark: false },
  { eyebrow: 'Privacy and Security', title: 'Your business is nobody else’s.', img: 'fc_security_4edf4d348_2x.jpg', dark: true },
  { eyebrow: 'Durability', title: 'Built to stand the test of time.', img: 'fc_durability_44004299a_2x.jpg', dark: true },
  { eyebrow: 'Apple Values', title: 'Our values drive everything we do.', img: 'fc_values_e5b10a05a_2x.jpg', dark: true },
]

const WHY = [
  { title: 'Save with Apple Trade In.', sub: 'Get credit toward a new Mac when you trade in an eligible device.', img: 'trade_in_f0404b799_2x.png' },
  { title: 'Pay over time, interest-free.', sub: 'When you choose to check out with Apple Card Monthly Installments.', img: 'apple_card_ee2a8ee40_2x.jpg' },
  { title: 'Customize your Mac.', sub: 'Choose your chip, memory, storage, even color.', img: 'customize_52caaf2f5_2x.jpg' },
  { title: 'Get flexible delivery and easy pickup.', sub: 'Choose two-hour delivery from an Apple Store, free delivery, or easy pickup options.', img: 'delivery_f43650245_2x.jpg' },
  { title: 'Get expert setup help.', sub: 'Have a Specialist get you set up in an online session.', img: 'setup_f2645f30d_2x.jpg' },
  { title: 'Explore a shopping experience designed around you.', sub: 'Use the Apple Store app to get a more personal way to shop.', img: 'apple_store_6678ce8c8_2x.jpg' },
  { title: 'Save on a new Mac with education pricing.', sub: 'Available for college students, faculty, and staff.', img: 'education_a68f7da4d_2x.jpg' },
]

const EXPAND = [
  { title: 'Mac and iPhone', text: 'Answer calls or messages from your iPhone directly on your Mac. See and control what’s on your iPhone from your Mac with iPhone Mirroring and Live Activities. Use Universal Clipboard to copy images, video, or text from your iPhone, then paste into another app on your nearby Mac.', img: 'mac_iphone_9877e07c8_2x.jpg' },
  { title: 'Mac and iPad', text: 'Sketch on your iPad and have it appear instantly on your Mac. Or use your iPad as a second display, so you can work on one screen while you reference the other.', img: 'mac_ipad_e3dad78c7_2x.jpg' },
  { title: 'Mac and Apple Watch', text: 'Automatically log in to your Mac when you’re wearing your Apple Watch with Auto Unlock. No password typing required.', img: 'mac_watch_0075a526e_2x.jpg' },
]

const IMAC_DOTS: Record<string, string> = { blue: 'd569f351c', green: 'f02f2102c', orange: 'f065edb6d', pink: 'cbcd01dea', purple: '5184607e5', yellow: '3d07e057d' }

export default function Mac() {
  const [tab, setTab] = useState<Cat>('all')
  const [open, setOpen] = useState(0)
  const list = useMemo(() => FAMILY.filter((p) => tab === 'all' || p.cat === tab), [tab])
  const tabIndex = TABS.findIndex((t) => t.id === tab)

  return (
    <div className="pp page-enter">
      <header className="pp-head">
        <Reveal as="h1" className="pp-title" variant="left">
          Mac
        </Reveal>
      </header>
      <ChapterNav items={CHAPTERS} />

      {/* Conoce a la familia */}
      <section className="family">
        <Reveal as="h2" className="pp-h2">
          Get to know the family.
        </Reveal>
        <Reveal className="tabs" variant="fade" role="tablist" style={{ '--i': tabIndex, '--n': TABS.length } as React.CSSProperties}>
          <span className="tabs__pill" aria-hidden="true" />
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'is-on' : ''} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </Reveal>
        <div className="family__rail" key={tab}>
          <Carousel label="Familia Mac">
            {list.map((p, i) => (
              <article className="fcard" key={p.name} style={{ '--d': `${i * 70}ms` } as React.CSSProperties}>
                <div className="fcard__img">
                  <img src={M(p.img)} alt={p.name} loading="lazy" />
                </div>
                <ul className="fcard__colors" aria-label="Colores">
                  {p.colors.map((c) => (
                    <li key={c} style={c.startsWith('#') ? { background: c } : undefined}>
                      {!c.startsWith('#') && <img src={M(`fp_color_indicator_${c}_${IMAC_DOTS[c]}.png`)} alt="" />}
                    </li>
                  ))}
                </ul>
                {p.isNew && <p className="new-label">New</p>}
                <h3>{p.name}</h3>
                <p className="fcard__desc">{p.desc}</p>
                <p className="fcard__price">{p.price}</p>
                <div className="fcard__cta">
                  <CtaButton label="Learn more" kind="primary" to={p.to} small />
                  <CtaButton label="Buy" kind="link" to={p.to} />
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Descubre el Mac */}
      <section className="discover">
        <Reveal as="h2" className="pp-h2">
          Get to know Mac.
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Descubre el Mac">
            {DISCOVER.map((d) => (
              <MediaCard key={d.title} img={M(d.img)} eyebrow={d.eyebrow} title={d.title} dark={d.dark} />
            ))}
          </Carousel>
        </Reveal>
      </section>

      {/* Cámbiate a Mac */}
      <section className="switch">
        <Reveal as="h2" className="pp-h2">
          Switch to Mac.
        </Reveal>
        <Reveal className="switch__card" variant="scale">
          <div className="switch__copy">
            <h3>Mac does that.</h3>
            <p>See how easy it is to switch to Mac.</p>
            <CtaButton label="Learn more" kind="link" />
          </div>
          <img src={M('mac_does_that_118f02192_2x.png')} alt="Mac con varias apps abiertas" loading="lazy" />
        </Reveal>
      </section>

      {/* Imprescindibles */}
      <section className="essentials">
        <Reveal as="h2" className="pp-h2">
          Mac essentials.
        </Reveal>
        <div className="essentials__grid">
          <Reveal as="article" className="ess">
            <h3>Mac accessories</h3>
            <p>Explore keyboards, mice, and other essentials.</p>
            <CtaButton label="Shop Mac accessories" kind="link" to="/accessories" />
            <img src={M('accessories_c0081b8ce_2x.png')} alt="" loading="lazy" />
          </Reveal>
          <Reveal as="article" className="ess" delay={120}>
            <p className="new-label">New</p>
            <h3>Studio Display</h3>
            <p>The 27-inch 5K Retina display pairs beautifully with any Mac.</p>
            <CtaButton label="Learn more" kind="link" />
            <img src={M('display_79e216ce4_2x.png')} alt="" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Por qué comprar en Apple */}
      <section className="why">
        <Reveal className="pp-headrow">
          <h2 className="pp-h2">Why Apple is the best place to buy Mac.</h2>
          <CtaButton label="Shop Mac" kind="link" to="/store" />
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Por qué comprar en Apple">
            {WHY.map((w) => (
              <article className="wcard" key={w.title}>
                <img src={M(w.img)} alt="" loading="lazy" />
                <h3>{w.title}</h3>
                <p>{w.sub}</p>
              </article>
            ))}
          </Carousel>
        </Reveal>
      </section>

      {/* Expande tu experiencia */}
      <section className="expand">
        <Reveal className="pp-headrow">
          <h2 className="pp-h2">Significant others.</h2>
          <CtaButton label="Learn more about Apple devices working together" kind="link" />
        </Reveal>
        <Reveal className="expand__box" variant="scale">
          <div className="expand__list">
            {EXPAND.map((e, i) => (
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
            {EXPAND.map((e, i) => (
              <img key={e.img} src={M(e.img)} alt="" className={open === i ? 'is-on' : ''} loading="lazy" />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Directorio */}
      <section className="pdir">
        <Reveal as="h2" className="pdir__title">
          Mac
        </Reveal>
        <div className="pdir__cols">
          <Reveal stagger={35} variant="fade">
            <p className="pdir__label stagger-item">Explore Mac</p>
            {['Explore All Mac', 'MacBook Neo', 'MacBook Air', 'MacBook Pro', 'iMac', 'Mac mini', 'Mac Studio', 'Mac Pro', 'Displays'].map((l) => (
              <Link to={l === 'MacBook Neo' ? '/mac/buy-macbook-neo' : '/mac'} className="pdir__big stagger-item" key={l}>
                {l}
              </Link>
            ))}
            <a className="pdir__small stagger-item" href="#">
              Compare Mac models
            </a>
            <a className="pdir__small stagger-item" href="#">
              Switch from PC to Mac
            </a>
          </Reveal>
          <Reveal stagger={35} variant="fade" delay={100}>
            <p className="pdir__label stagger-item">More from Mac</p>
            {['Mac Support', 'macOS Tahoe', 'Apple Intelligence', 'Apps by Apple', 'Better with iPhone', 'iCloud+', 'Mac for Business', 'Education'].map((l) => (
              <a href="#" className="pdir__small stagger-item" key={l}>
                {l}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      <Footnotes
        items={[
          '1. Testing conducted by Apple using preproduction systems. Battery life varies by use and configuration.',
          '2. Software and content may be sold separately. Title availability is subject to change.',
          '3. Apple Intelligence is available in beta. Some features may not be available in all regions or languages.',
          'Not all configurations are available in all countries or authorized resellers. Performance claims vary by model and configuration.',
        ]}
      />
    </div>
  )
}
