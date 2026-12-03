import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Carousel, CtaButton } from '../components/kit'
import { Reveal } from '../lib/motion'
import './Accessories.css'
import { asset } from '../lib/asset'

const A = (f: string) => asset('apple.com-accessories', `assets/${f}`)

type Item = { img: string; name: string; price: string; tag?: string; sw?: string[] }
type Shelf = { title: string; link: string; items: Item[] }

const SHELVES: Shelf[] = [
  {
    title: 'Featured iPhone Accessories',
    link: 'Shop all iPhone accessories',
    items: [
      { img: 'MHWJ4.png', tag: 'New', name: 'iPhone 17e Silicone Case with MagSafe – Soft Pink', price: '$49.00', sw: ['MHWJ4', 'MHWD4', 'MHWE4', 'MHWF4', 'MHWG4', 'MHWH4'] },
      { img: 'MHYY4.png', tag: 'New', name: 'Crossbody Strap – Soft Pink', price: '$59.00', sw: ['MHYY4', 'MHYU4', 'MHYV4', 'MHYW4', 'MHYX4'] },
      { img: 'MGD74.png', name: 'MagSafe Charger (1 m)', price: '$39.00' },
      { img: 'MGF24.png', name: 'iPhone 17 Pro Clear Case with MagSafe', price: '$49.00' },
      { img: 'MHW04.png', tag: 'New', name: 'iPhone 17 Pro Silicone Case with MagSafe – Bright Guava', price: '$49.00', sw: ['MHW04', 'MHR24', 'MHR34'] },
      { img: 'MGPG4.png', name: 'MagSafe Battery', price: '$99.00' },
      { img: 'MGKN4.png', name: '20W USB-C Power Adapter', price: '$19.00' },
    ],
  },
  {
    title: 'Apple Watch Bands',
    link: 'Shop all bands',
    items: [
      { img: 'MHYK4ref.png', tag: 'New', name: 'Clementine Sport Band', price: '$49.00', sw: ['MHYK4ref', 'MHYF4ref', 'MHYH4ref', 'MFTA4ref', 'MFTE4ref', 'MFTH4ref'] },
      { img: 'MHYW4.png', tag: 'New', name: 'Bright Guava Sport Loop', price: '$49.00', sw: ['MGA94ref', 'MGAE4ref', 'MGAH4ref', 'MGAQ4ref', 'MGAV4ref'] },
      { img: 'MGJ44ref.png', name: 'Gold Milanese Loop', price: '$99.00' },
      { img: 'MG9D4ref.png', name: 'Bronze Trail Loop', price: '$99.00' },
      { img: 'MGC24ref.png', name: 'Black Nike Sport Band', price: '$49.00' },
      { img: 'MHXR4.png', name: 'Red Hermès Single Tour', price: '$349.00' },
      { img: 'MHXU4.png', name: 'Slate Blue Ocean Band', price: '$99.00' },
    ],
  },
  {
    title: 'Featured iPad Accessories',
    link: 'Shop all iPad accessories',
    items: [
      { img: 'MX2D3.png', name: 'Apple Pencil (USB-C)', price: '$79.00' },
      { img: 'MWR53.png', name: 'Magic Keyboard for iPad Air 11-inch (M4) – Black', price: '$269.00', sw: ['MWR43DK', 'MWR53CH'] },
      { img: 'MWK73.png', name: 'Smart Folio for iPad Air 11-inch (M4) – Sage', price: '$79.00', sw: ['MWK23', 'MWK33', 'MWK43', 'MWK53'] },
      { img: 'MUWA3.png', name: 'Apple Pencil Pro', price: '$129.00' },
      { img: 'MQDP3.png', name: 'Magic Keyboard Folio for iPad', price: '$249.00' },
      { img: 'MC2T4.png', name: 'Smart Folio for iPad mini – Light Violet', price: '$59.00', sw: ['MC2Q4', 'MC2T4', 'MC2U4', 'MC2V4'] },
    ],
  },
  {
    title: 'Featured Mac Accessories',
    link: 'Shop all Mac Accessories',
    items: [
      { img: 'MFEX4.png', tag: 'New', name: 'Studio Display', price: '$1,599.00' },
      { img: 'MFEL4.png', tag: 'New', name: 'Studio Display XDR', price: '$3,299.00' },
      { img: 'MXK63.png', name: 'Magic Mouse', price: '$99.00', sw: ['MXK53', 'MXK63'] },
      { img: 'MXK83.png', name: 'Magic Keyboard with Touch ID and Numeric Keypad', price: '$199.00' },
      { img: 'MXKA3.png', name: 'Magic Trackpad', price: '$149.00' },
      { img: 'MDF14.png', name: '240W USB-C Charge Cable (2 m)', price: '$29.00' },
      { img: 'MUF82.png', name: 'USB-C Digital AV Multiport Adapter', price: '$69.00' },
    ],
  },
  {
    title: 'Sound Essentials',
    link: 'Shop Headphones and Speakers',
    items: [
      { img: 'airpods-pro-3-hero-select-202509.png', tag: 'Free Engraving', name: 'AirPods Pro 3', price: '$249.00' },
      { img: 'airpods-4-anc-select-202409.png', tag: 'Free Engraving', name: 'AirPods 4 with Active Noise Cancellation', price: '$179.00' },
      { img: 'airpods-max-select-202409-midnight.png', tag: 'Free Engraving', name: 'AirPods Max – Midnight', price: '$549.00', sw: ['airpods-max-select-202409-blue', 'airpods-max-select-202409-starlight', 'airpods-max-select-202409-midnight', 'airpods-max-select-202409-orange', 'airpods-max-select-202409-purple'] },
      { img: 'MX753.png', name: 'Powerbeats Pro 2 – High-Performance Earbuds', price: '$249.99', sw: ['MX723', 'MX733', 'MX743', 'MX753'] },
      { img: 'MQTR3.png', name: 'Beats Studio Pro Wireless Headphones', price: '$349.99', sw: ['MQTP3', 'MQTQ3', 'MQTR3', 'MQTT3'] },
      { img: 'MWQW3.png', name: 'Beats Pill – Portable Speaker', price: '$149.99' },
      { img: 'homepod-mini-select-blue-202110.png', name: 'HomePod mini – Blue', price: '$99.00', sw: ['homepod-mini-select-blue-202110', 'homepod-mini-select-midnight-202407', 'homepod-mini-select-orange-202110', 'homepod-mini-select-white-202110', 'homepod-mini-select-yellow-202110'] },
      { img: 'homepod-select-midnight-202210.png', name: 'HomePod – Midnight', price: '$299.00', sw: ['homepod-select-midnight-202210', 'homepod-select-white-202210'] },
    ],
  },
  {
    title: 'AirTag',
    link: 'Shop all AirTag accessories',
    items: [
      { img: 'airtag-1pack-select-202601.png', tag: 'New', name: 'AirTag', price: '$29.00' },
      { img: 'airtag-4pack-select-202601.png', tag: 'New', name: 'AirTag 4 pack', price: '$99.00' },
      { img: 'MGFX4.png', name: 'AirTag FineWoven Key Ring – Moss', price: '$35.00', sw: ['MGF04', 'MGF14', 'MGF84', 'MGF94', 'MGFX4'] },
      { img: 'HS9M2.png', name: 'Belkin Secure Holder with Strap for AirTag', price: '$12.95' },
      { img: 'HS9L2.png', name: 'Belkin Secure Holder with Key Ring – 4 pack', price: '$39.95' },
      { img: 'HRXY2_FV501.png', name: 'AirTag Loop', price: '$29.00' },
    ],
  },
]

const BY_PRODUCT = [
  ['Mac', 'icon-product-mac.png', '/mac'],
  ['iPad', 'icon-product-ipad.png', '/ipad'],
  ['iPhone', 'icon-product-iphone.png', '/iphone'],
  ['Watch', 'icon-product-watch.png', '/watch'],
  ['Apple Vision Pro', 'icon-product-vision-pro.png', '/vision'],
  ['AirPods', 'icon-product-airpods.png', '/airpods'],
  ['TV & Home', 'icon-product-tv.png', '/tv-home'],
  ['Beats', 'icon-product-beats.png', ''],
]
const BY_CATEGORY = [
  ['New Arrivals', 'icon-category-new-arrivals.png'],
  ['Cases & Protection', 'icon-category-cases-protection.png'],
  ['Watch Bands', 'icon-category-watch-bands.png'],
  ['Charging Essentials', 'icon-category-charging-essentials.png'],
  ['MagSafe', 'icon-category-magsafe.png'],
  ['Headphones & Speakers', 'icon-category-audio-music.png'],
  ['Mice & Keyboards', 'icon-category-mice-keyboards.png'],
  ['Creative Tools', 'icon-category-creative-tools.png'],
  ['Health & Fitness', 'icon-category-health-fitness.png'],
  ['Home Automation', 'icon-category-home-automation.png'],
  ['Networking', 'icon-category-house-wifi.png'],
  ['Photography', 'icon-category-photography-creativity.png'],
  ['Storage', 'icon-category-storage.png'],
  ['Gaming', 'icon-category-gaming.png'],
  ['Accessibility', 'icon-category-accessibility.png'],
  ['AirTag', 'icon-category-airtag.png'],
  ['Software', 'icon-category-software.png'],
]

function ProductCard({ img, name, price, tag, sw }: Item) {
  return (
    <article className="acard">
      <div className="acard__media">
        <img src={A(img)} alt="" loading="lazy" />
      </div>
      <ul className="acard__sw">
        {(sw ?? []).slice(0, 6).map((s) => (
          <li key={s}>
            <img src={A(`${s}_SW_COLOR.png`)} alt="" />
          </li>
        ))}
        {sw && sw.length > 6 && <li className="acard__more">+</li>}
      </ul>
      <p className="new-label acard__tag">{tag ?? ' '}</p>
      <h3>{name}</h3>
      <p className="acard__price">{price}</p>
    </article>
  )
}

export default function Accessories() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<'product' | 'category'>('product')
  const [more, setMore] = useState(true)

  const all = useMemo(() => SHELVES.flatMap((s) => s.items), [])
  const q = query.trim().toLowerCase()
  const results = q ? all.filter((i) => i.name.toLowerCase().includes(q)) : []
  const browse = tab === 'product' ? BY_PRODUCT : BY_CATEGORY
  const visible = more ? browse : browse.slice(0, 5)

  return (
    <div className="acc-page page-enter">
      <div className="acc-sub">
        <span>Accessories</span>
        <button>Browse all ⌄</button>
      </div>

      <section className="acc-hero">
        <Reveal className="acc-hero__copy" variant="left" stagger={90}>
          <h1 className="stagger-item">Meet your match.</h1>
          <p className="stagger-item">The accessories you love. In a new mix of colors and textures.</p>
          <span className="stagger-item">
            <CtaButton label="Shop all iPhone accessories" kind="link" />
          </span>
          <span className="stagger-item">
            <CtaButton label="Shop all Apple Watch bands" kind="link" />
          </span>
        </Reveal>
        <Reveal className="acc-hero__img" variant="scale" delay={150}>
          <img src={A('aalp-accessories-header-202603.png')} alt="Fundas para iPhone y correas para Apple Watch" />
        </Reveal>
      </section>

      <section className="acc-find">
        <Reveal as="h2">Find the accessories you’re looking for.</Reveal>
        <Reveal className="acc-search" variant="fade">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.4 15.4 5 5" />
          </svg>
          <input type="search" placeholder="Search accessories" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar accesorios" />
        </Reveal>

        {q ? (
          <div className="acc-results" key={q}>
            <p className="acc-results__count">
              {results.length} {results.length === 1 ? 'result' : 'results'} for “{query.trim()}”
            </p>
            <div className="acc-results__grid">
              {results.map((r) => (
                <ProductCard key={r.name} {...r} />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="acc-tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'product'} className={tab === 'product' ? 'is-on' : ''} onClick={() => setTab('product')}>
                Browse by Product
              </button>
              <button role="tab" aria-selected={tab === 'category'} className={tab === 'category' ? 'is-on' : ''} onClick={() => setTab('category')}>
                Browse by Category
              </button>
            </div>
            <ul className="acc-browse" key={tab}>
              {visible.map(([label, icon, to], i) => (
                <li key={label} style={{ '--i': i } as React.CSSProperties}>
                  <Link to={to || '#'} onClick={(e) => !to && e.preventDefault()}>
                    <span className="acc-browse__icon">
                      <img src={A(icon)} alt="" />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="acc-more">
              <button onClick={() => setMore((m) => !m)}>{more ? 'Show less ⌃' : 'Show more ⌄'}</button>
            </div>
          </>
        )}
      </section>

      {SHELVES.map((s) => (
        <section className="acc-shelf" key={s.title}>
          <Reveal as="h2">{s.title}</Reveal>
          <Reveal variant="fade">
            <Carousel label={s.title} dots>
              {s.items.map((i) => (
                <ProductCard key={i.name} {...i} />
              ))}
            </Carousel>
          </Reveal>
          <p className="acc-shelf__link">
            <CtaButton label={s.link} kind="link" />
          </p>
        </section>
      ))}
    </div>
  )
}
