import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Carousel, Footnotes } from '../components/kit'
import { Reveal } from '../lib/motion'
import './Store.css'
import { asset } from '../lib/asset'

const S = (f: string) => asset('apple.com-store', `assets/${f}`)
const X = (folder: string, f: string) => asset(folder, f)

const NAV = [
  { label: 'Mac', img: 'store-card-13-mac-nav-202603.png', to: '/mac' },
  { label: 'iPhone', img: 'store-card-13-iphone-nav-202509.png', to: '/iphone' },
  { label: 'iPad', img: 'store-card-13-ipad-nav-202405.png', to: '/ipad' },
  { label: 'Apple Watch', img: 'store-card-13-watch-nav-202509.png', to: '/watch' },
  { label: 'Apple Vision Pro', img: 'store-card-13-vision-pro-nav-202401.png', to: '/vision' },
  { label: 'AirPods', img: 'store-card-13-airpods-nav-202509.png', to: '/airpods' },
  { label: 'AirTag', img: 'store-card-13-airtags-nav-202601.png' },
  { label: 'Apple TV 4K', img: 'store-card-13-appletv-nav-202210.png', to: '/tv-home' },
  { label: 'HomePod', img: 'store-card-13-homepod-nav-202301.png', to: '/tv-home' },
  { label: 'Accessories', img: 'store-card-13-accessories-nav-202603.png', to: '/accessories' },
  { label: 'Apple Gift Card', img: 'store-card-13-holiday-giftcards-asit-agc-nav-202111.png' },
]

const LATEST = [
  { eyebrow: 'Pre-order now', title: 'MacBook Neo', sub: 'The magic of Mac at a surprising price.', price: 'From $599 or $49.91/mo. for 12 mo.*', img: 'store-card-40-macbook-neo-202603.jpg' },
  { eyebrow: 'Pre-order now', title: 'iPhone 17e', sub: 'Feature stacked. Value packed.', price: 'From $599 or $24.95/mo. for 24 mo.**', img: 'store-card-40-iphone-17e-202603.jpg' },
  { eyebrow: 'Pre-order new models now', title: 'MacBook Pro', sub: 'Now with M5, M5 Pro, and M5 Max.', price: 'From $1699 or $141.58/mo. for 12 mo.*', img: 'store-card-40-macbook-pro-202510.jpg', dark: true },
  { eyebrow: 'Pre-order now', title: 'MacBook Air', sub: 'Now supercharged by M5.', price: 'From $1099 or $91.58/mo. for 12 mo.*', img: 'store-card-40-macbook-air-202603.jpg' },
]

const DIFF = [
  { icon: 'default (9).svg', color: '#0071e3', text: (<><b style={{ color: '#0071e3' }}>Trade in your current device.</b> Get credit toward a new one.</>) },
  { icon: 'default (7).svg', color: '#1d8f3c', text: (<>Pay in full or <b style={{ color: '#1d8f3c' }}>pay over time.</b> Your choice.</>) },
  { icon: 'default (8).svg', color: '#8b3dd9', text: (<>Make them yours. <b style={{ color: '#8b3dd9' }}>Engrave a mix of emoji, names, and numbers for free.</b></>) },
  { icon: 'default (6).svg', color: '#1d8f3c', text: (<>Enjoy <b style={{ color: '#1d8f3c' }}>two-hour delivery</b> from an Apple Store, <b style={{ color: '#1d8f3c' }}>free delivery</b>, or <b style={{ color: '#1d8f3c' }}>easy pickup.</b><sup>1</sup></>) },
  { icon: 'default (10).svg', color: '#0071e3', text: (<>Shop in the <b style={{ color: '#0071e3' }}>Apple Store app.</b> Get a personalized experience.</>) },
]

type Product = { img: string; isNew?: boolean; eyebrow?: string; name: string; price: string; swatches?: string[] }
const ACCESSORIES: Product[] = [
  { img: X('apple.com-iphone', 'assets-i17/case_silicone__65m4raqlgiqm_large_2x.jpg'), isNew: true, name: 'iPhone 17 Pro Silicone Case with MagSafe – Midnight', price: '$49.00', swatches: ['MHWD4', 'MHWE4', 'MHWF4', 'MHWG4', 'MHWH4', 'MHWJ4'] },
  { img: X('apple.com-iphone', 'assets-i17/strap__csrhykxu02i6_large_2x.jpg'), isNew: true, name: 'Crossbody Strap – Black', price: '$59.00', swatches: ['MH004', 'MH014', 'MH024', 'MH044', 'MHW04'] },
  { img: X('apple.com-iphone', 'assets-i17/case_techwoven__d2jor3f47rma_large_2x.jpg'), isNew: true, name: 'iPhone 17 Pro TechWoven Case with MagSafe – Saddle Brown', price: '$59.00', swatches: ['MGGE4', 'MGGG4', 'MGGH4', 'MGGK4'] },
]
const AUDIO: Product[] = [
  { img: X('apple.com-accessories', 'assets/airpods-pro-3-hero-select-202509.png'), eyebrow: 'Free Engraving', name: 'AirPods Pro 3', price: '$249.00' },
  { img: X('apple.com-accessories', 'assets/airpods-4-anc-select-202409.png'), eyebrow: 'Free Engraving', name: 'AirPods 4 with Active Noise Cancellation', price: '$179.00' },
  {
    img: X('apple.com-accessories', 'assets/airpods-max-select-202409-midnight.png'),
    eyebrow: 'Free Engraving',
    name: 'AirPods Max – Midnight',
    price: '$549.00',
    swatches: ['airpods-max-select-202409-midnight', 'airpods-max-select-202409-starlight', 'airpods-max-select-202409-blue', 'airpods-max-select-202409-purple', 'airpods-max-select-202409-orange'],
  },
]

type Card = { eyebrow?: string; title: ReactNode; sub?: ReactNode; img: string; dark?: boolean; imgClass?: string; style?: CSSProperties }

function StoreCard({ eyebrow, title, sub, img, dark, imgClass = '', style }: Card) {
  return (
    <article className={`scard ${dark ? 'scard--dark on-dark' : ''}`} style={style}>
      <div className="scard__copy">
        {eyebrow && <p className="scard__eyebrow">{eyebrow}</p>}
        <h3 className="scard__title">{title}</h3>
        {sub && <p className="scard__sub">{sub}</p>}
      </div>
      <img className={`scard__img ${imgClass}`} src={img} alt="" loading="lazy" />
    </article>
  )
}

function ProductCard({ img, isNew, eyebrow, name, price, swatches }: Product) {
  return (
    <article className="pcard">
      <div className="pcard__media">
        <img src={img} alt="" loading="lazy" />
      </div>
      {swatches && (
        <ul className="pcard__swatches" aria-label="Colores">
          {swatches.map((s) => (
            <li key={s}>
              <img src={S(`${s}_SW_COLOR.png`)} alt="" />
            </li>
          ))}
        </ul>
      )}
      <div className="pcard__copy">
        {isNew && <p className="new-label">New</p>}
        {eyebrow && <p className="new-label">{eyebrow}</p>}
        <h3>{name}</h3>
        <p className="pcard__price">{price}</p>
      </div>
    </article>
  )
}

function Shelf({ title, tail, children }: { title: string; tail: string; children: ReactNode[] }) {
  return (
    <section className="shelf">
      <Reveal as="h2" className="shelf__title">
        {title} <span>{tail}</span>
      </Reveal>
      <Reveal variant="fade">
        <Carousel label={title}>{children}</Carousel>
      </Reveal>
    </section>
  )
}

export default function Store() {
  return (
    <div className="store page-enter">
      <header className="store__head">
        <Reveal as="h1" className="store__title" variant="left">
          Store
        </Reveal>
        <Reveal className="store__help" variant="right" delay={120}>
          <p>The best way to buy the products you love.</p>
          <a href="#" className="store__ext" onClick={(e) => e.preventDefault()}>
            <img src={S('store-chat-specialist-icon-202512_AV2.png')} alt="" />
            Connect with a Specialist ↗
          </a>
          <a href="#" className="store__ext" onClick={(e) => e.preventDefault()}>
            Find an Apple Store ↗
          </a>
        </Reveal>
      </header>

      <Reveal as="nav" className="store__nav" stagger={40} variant="fade" aria-label="Categorías">
        {NAV.map((n) => (
          <Link key={n.label} to={n.to ?? '#'} className="store__navitem stagger-item" onClick={(e) => !n.to && e.preventDefault()}>
            <img src={S(n.img)} alt="" />
            <span>{n.label}</span>
          </Link>
        ))}
      </Reveal>

      <Shelf title="The latest." tail="Take a look at what’s new, right now.">
        {LATEST.map((c) => (
          <article className={`scard scard--latest ${c.dark ? 'scard--dark on-dark' : ''}`} key={c.title}>
            <img className="scard__bg" src={S(c.img)} alt="" loading="lazy" />
            <div className="scard__copy">
              <p className="scard__eyebrow scard__eyebrow--orange">{c.eyebrow}</p>
              <h3 className="scard__title">{c.title}</h3>
              <p className="scard__sub scard__sub--strong">{c.sub}</p>
              <p className="scard__price">{c.price}</p>
            </div>
          </article>
        ))}
      </Shelf>

      <Shelf title="Help is here." tail="Whenever and however you need it.">
        {[
          <StoreCard key="a" eyebrow="Apple Specialist" title="Shop one on one with a Specialist. Online or in a store." img={X('apple.com-iphone', 'assets-main/specialist__bxk6m5pp2k3m_large_2x.jpg')} imgClass="scard__img--bottom" />,
          <StoreCard key="b" title="Shop with a Specialist over video." sub="Choose your next device in a guided, one-way video session." img={X('apple.com-iphone', 'assets-main/modal_specialist__27gy9yrtl5em_large.jpg')} imgClass="scard__img--bottom" />,
          <StoreCard key="c" eyebrow="Today at Apple" title="Explore Apple Intelligence" sub="Come try it for yourself in a free session at the Apple Store." img={X('apple.com-support', 'assets/tile-feature-round-todayatapple.png')} imgClass="scard__img--bottom scard__img--wide" />,
        ]}
      </Shelf>

      <section className="shelf">
        <Reveal as="h2" className="shelf__title">
          The Apple Store difference. <span>Even more reasons to shop with us.</span>
        </Reveal>
        <Reveal variant="fade">
          <Carousel label="Ventajas">
            {DIFF.map((d, i) => (
              <article className="diff" key={i}>
                <span className="diff__icon" style={{ backgroundColor: d.color, WebkitMaskImage: `url("${S(d.icon)}")`, maskImage: `url("${S(d.icon)}")` }} />
                <p>{d.text}</p>
              </article>
            ))}
          </Carousel>
        </Reveal>
      </section>

      <Shelf title="Accessories." tail="Essentials that pair perfectly with your favorite devices.">
        {[
          <StoreCard key="feat" title="Here and wow." sub="The accessories you love. In a fresh mix of colors." img={X('apple.com-store', 'assets/store-card-13-accessories-nav-202603.png')} imgClass="scard__img--product" />,
          ...ACCESSORIES.map((p) => <ProductCard key={p.name} {...p} />),
        ]}
      </Shelf>

      <Shelf title="Loud and clear." tail="Unparalleled choices for rich, high-quality sound.">
        {[
          <StoreCard key="music" title="Get 3 months of Apple Music free." sub="Included with the purchase of select Apple devices.²" img={X('apple.com-airpods', 'assets/music_album_stack__bi4gk5n0vwb6_large_2x.png')} imgClass="scard__img--product" />,
          ...AUDIO.map((p) => <ProductCard key={p.name} {...p} />),
        ]}
      </Shelf>

      <Shelf title="The Apple experience." tail="Do even more with Apple products and services.">
        {[
          <StoreCard
            key="ai"
            title={
              <>
                <span className="ai-gradient">Apple Intelligence.</span> Create, communicate, and get things done effortlessly.<sup>3</sup>
              </>
            }
            img={X('apple.com-iphone', 'assets-i17/highlights_apple_intelligence__c9a098yssb8m_large.jpg')}
            imgClass="scard__img--bottom scard__img--wide"
            dark
          />,
          <StoreCard key="music" eyebrow="Apple Music" title="Listen to over 100 million songs." img={X('apple.com-tv-home', 'assets/apple_experience_full_music_new__eagu8vpv27qu_small_2x.png')} imgClass="scard__img--bottom scard__img--wide" />,
          <StoreCard key="care" eyebrow="AppleCare" title="Handled with AppleCare." sub="Protect your products individually with AppleCare+ or multiple products with AppleCare One." img={X('apple.com-support', 'assets/tile-side-applecare.image.large_2x.png')} imgClass="scard__img--bottom scard__img--wide" />,
        ]}
      </Shelf>

      <Shelf title="Savings and offers." tail="Exclusive deals, special stores and more.">
        {[
          <StoreCard key="carrier" eyebrow="Carrier deals at Apple" title="Get up to $830–$1100 in credit on a new iPhone." sub="Explore deals that accept eligible trade-in devices in any condition — and some that don’t require a trade-in at all.†" img={X('apple.com-iphone', 'assets-main/carrier__dllu07ktiuaa_large_2x.jpg')} imgClass="scard__img--product" />,
          <StoreCard key="edu" eyebrow="Education" title="Buy a new Mac or iPad with education savings.⁴" img={X('apple.com-mac', 'assets/education_a68f7da4d_2x.jpg')} imgClass="scard__img--product" />,
          <StoreCard key="bag" eyebrow="Delivery and pickup" title="Get free delivery, or pick up at an Apple Store." img={X('apple.com-mac', 'assets/delivery_f43650245_2x.jpg')} imgClass="scard__img--product" />,
        ]}
      </Shelf>

      <section className="quick">
        <Reveal as="h2" className="quick__title">
          Quick Links
        </Reveal>
        <Reveal as="ul" className="quick__list" stagger={50} variant="fade">
          {['Find a Store', 'Order Status', 'Shopping Help', 'Returns', 'Your Saves'].map((q) => (
            <li className="stagger-item" key={q}>
              <a href="#" onClick={(e) => e.preventDefault()}>
                {q}
              </a>
            </li>
          ))}
        </Reveal>
      </section>

      <Footnotes
        items={[
          '* Financing available to qualified customers, subject to credit approval and credit limit, and requires you to select Apple Card Monthly Installments (ACMI) as your payment type at checkout at Apple.',
          '** Financing available to qualified customers, subject to credit approval and credit limit. iPhone purchased with ACMI is always unlocked, so you can switch carriers at any time.',
          '† Carrier deals require activation and a qualifying plan. Monthly price reflects net monthly payment after carrier credits applied over the term of the installment plan.',
          '1. Two-hour delivery on eligible Apple products in most metros. Offer is not available on customized Mac, engraved products, and for certain order types.',
          '2. New subscribers only. Plan automatically renews until cancelled. Restrictions and other terms apply.',
          '3. Apple Intelligence is available in beta. Some features may not be available in all regions or languages.',
          '4. Special pricing available to qualified customers.',
        ]}
      />
    </div>
  )
}
