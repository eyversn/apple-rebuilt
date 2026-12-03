import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

type Group = { title: string; big?: boolean; links: string[] }
type Item = { label: string; to: string; groups: Group[] }

const NAV: Item[] = [
  {
    label: 'Store',
    to: '/store',
    groups: [
      { title: 'Shop', big: true, links: ['Shop the Latest', 'Mac', 'iPad', 'iPhone', 'Apple Watch', 'Apple Vision Pro', 'AirPods', 'Accessories'] },
      { title: 'Quick Links', links: ['Find a Store', 'Order Status', 'Apple Trade In', 'Financing', 'Personal Setup'] },
      { title: 'Shop Special Stores', links: ['Certified Refurbished', 'Education', 'Business', 'Veterans and Military', 'Government'] },
    ],
  },
  {
    label: 'Mac',
    to: '/mac',
    groups: [
      { title: 'Explore Mac', big: true, links: ['Explore All Mac', 'MacBook Neo', 'MacBook Air', 'MacBook Pro', 'iMac', 'Mac mini', 'Mac Studio', 'Mac Pro', 'Displays'] },
      { title: 'Shop Mac', links: ['Shop Mac', 'Help Me Choose', 'Mac Accessories', 'Apple Trade In', 'Financing'] },
      { title: 'More from Mac', links: ['Mac Support', 'AppleCare', 'macOS Tahoe', 'Apple Intelligence', 'Apps by Apple', 'Continuity', 'iCloud+', 'Mac for Business', 'Education'] },
    ],
  },
  {
    label: 'iPad',
    to: '/ipad',
    groups: [
      { title: 'Explore iPad', big: true, links: ['Explore All iPad', 'iPad Pro', 'iPad Air', 'iPad', 'iPad mini', 'Apple Pencil', 'Keyboards'] },
      { title: 'Shop iPad', links: ['Shop iPad', 'iPad Accessories', 'Apple Trade In', 'Financing'] },
      { title: 'More from iPad', links: ['iPad Support', 'AppleCare', 'iPadOS 26', 'Apple Intelligence', 'Apps by Apple', 'iCloud+', 'Education'] },
    ],
  },
  {
    label: 'iPhone',
    to: '/iphone',
    groups: [
      { title: 'Explore iPhone', big: true, links: ['Explore All iPhone', 'iPhone 17 Pro', 'iPhone Air', 'iPhone 17', 'iPhone 17e', 'iPhone 16'] },
      { title: 'Shop iPhone', links: ['Shop iPhone', 'iPhone Accessories', 'Apple Trade In', 'Carrier Deals', 'Financing'] },
      { title: 'More from iPhone', links: ['iPhone Support', 'AppleCare', 'iOS 26', 'Apple Intelligence', 'Apps by Apple', 'iPhone Privacy', 'iCloud+', 'Wallet, Pay, Card', 'Siri'] },
    ],
  },
  {
    label: 'Watch',
    to: '/watch',
    groups: [
      { title: 'Explore Watch', big: true, links: ['Explore All Apple Watch', 'Apple Watch Series 11', 'Apple Watch Ultra 3', 'Apple Watch SE 3', 'Apple Watch Nike', 'Apple Watch Hermès'] },
      { title: 'Shop Watch', links: ['Shop Apple Watch', 'Apple Watch Studio', 'Apple Watch Bands', 'Apple Watch Accessories', 'Apple Trade In', 'Financing'] },
      { title: 'More from Watch', links: ['Apple Watch Support', 'AppleCare', 'watchOS 26', 'Apple Watch For Your Kids', 'Apps by Apple', 'Apple Fitness+'] },
    ],
  },
  {
    label: 'Vision',
    to: '/vision',
    groups: [
      { title: 'Explore Vision', big: true, links: ['Explore Apple Vision Pro'] },
      { title: 'Shop Vision', links: ['Shop Apple Vision Pro', 'Apple Vision Pro Accessories', 'Book a Demo', 'Financing'] },
      { title: 'More from Vision', links: ['Apple Vision Pro Support', 'AppleCare', 'visionOS 26'] },
    ],
  },
  {
    label: 'AirPods',
    to: '/airpods',
    groups: [
      { title: 'Explore AirPods', big: true, links: ['Explore All AirPods', 'AirPods 4', 'AirPods Pro 3', 'AirPods Max'] },
      { title: 'Shop AirPods', links: ['Shop AirPods', 'AirPods Accessories'] },
      { title: 'More from AirPods', links: ['AirPods Support', 'AppleCare', 'Apple Music'] },
    ],
  },
  {
    label: 'TV & Home',
    to: '/tv-home',
    groups: [
      { title: 'Explore TV & Home', big: true, links: ['Explore TV & Home', 'Apple TV 4K', 'HomePod', 'HomePod mini'] },
      { title: 'Shop TV & Home', links: ['Shop Apple TV 4K', 'Shop HomePod', 'Shop HomePod mini', 'Shop Siri Remote', 'TV & Home Accessories'] },
      { title: 'More from TV & Home', links: ['Apple TV Support', 'HomePod Support', 'AppleCare', 'Apple TV app', 'Apple TV', 'Home app', 'Apple Music', 'Siri', 'AirPlay'] },
    ],
  },
  {
    label: 'Entertainment',
    to: '/entertainment',
    groups: [
      { title: 'Explore Entertainment', big: true, links: ['Explore Entertainment', 'Apple One', 'Apple TV', 'Apple Music', 'Apple Arcade', 'Apple Fitness+', 'Apple News+', 'Apple Podcasts', 'Apple Books', 'App Store'] },
      { title: 'Support', links: ['Apple TV Support', 'Apple Music Support'] },
    ],
  },
  {
    label: 'Accessories',
    to: '/accessories',
    groups: [
      { title: 'Shop Accessories', big: true, links: ['All Accessories', 'Mac', 'iPad', 'iPhone', 'Apple Watch', 'Apple Vision Pro', 'TV & Home'] },
      { title: 'Explore Accessories', links: ['Made by Apple', 'Beats by Dr. Dre', 'AirTag'] },
    ],
  },
  {
    label: 'Support',
    to: '/support',
    groups: [
      { title: 'Explore Support', big: true, links: ['iPhone', 'Mac', 'iPad', 'Watch', 'Apple Vision Pro', 'AirPods', 'Music', 'TV'] },
      { title: 'Get Help', links: ['Community', 'Check Coverage', 'Repair', 'Contact Us'] },
      { title: 'Helpful Topics', links: ['Get AppleCare', 'Apple Account and Password', 'Billing & Subscriptions', 'Accessibility'] },
    ],
  },
]

/** Página del App Store (copia estática de apps.apple.com en public/app-store) */
const APP_STORE_URL = `${import.meta.env.BASE_URL}app-store/index.html`

const SEARCH_LINKS = ['Find a Store', 'Apple Vision Pro', 'AirPods', 'Apple Intelligence', 'Apple Trade In']
const SUPPORT_LINKS = [
  'If you forgot your Apple Account password',
  'If you forgot your iPhone passcode or your iPhone is disabled',
  'If you want to cancel a subscription from Apple',
  'Update your iPhone or iPad',
  'Find your lost Apple device',
]

type Panel = { kind: 'menu'; index: number } | { kind: 'search' } | { kind: 'bag' } | null

const AppleLogo = () => (
  <svg viewBox="0 0 814 1000" aria-hidden="true">
    <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.3-81.3-105.9-207.7-105.9-328.5 0-193.1 125.4-295.6 249.1-295.6 65.7 0 120.4 43.1 161.6 43.1 39.5 0 101-45.4 175.8-45.4 28.4 0 130.6 2.6 197.9 99.8zm-234.4-184.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.4 32.4-56.1 83.6-56.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 136.5-71.3z" />
  </svg>
)
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.4 15.4 5 5" />
  </svg>
)
const BagIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4.5" y="7.5" width="15" height="13" rx="2.6" />
    <path d="M8.8 7.5V6.6a3.2 3.2 0 0 1 6.4 0v.9" />
  </svg>
)
const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="flyout__arrow">
    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
  </svg>
)

export default function Navbar() {
  const [panel, setPanel] = useState<Panel>(null)
  const [mobile, setMobile] = useState(false)
  const openTimer = useRef<number>(0)
  const closeTimer = useRef<number>(0)
  const location = useLocation()
  const searchInput = useRef<HTMLInputElement>(null)

  // Cerrar todo al cambiar de página (comparando durante el render, sin efecto)
  const [path, setPath] = useState(location.pathname)
  if (path !== location.pathname) {
    setPath(location.pathname)
    setPanel(null)
    setMobile(false)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setPanel(null), setMobile(false))
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (panel?.kind === 'search') window.setTimeout(() => searchInput.current?.focus(), 250)
  }, [panel])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
  }, [mobile])

  const hoverOpen = (index: number) => {
    window.clearTimeout(closeTimer.current)
    window.clearTimeout(openTimer.current)
    // Si ya hay un panel abierto, cambiar al instante; si no, una pequeña espera evita aperturas accidentales
    const delay = panel?.kind === 'menu' ? 0 : 160
    openTimer.current = window.setTimeout(() => setPanel({ kind: 'menu', index }), delay)
  }
  const hoverClose = () => {
    window.clearTimeout(openTimer.current)
    closeTimer.current = window.setTimeout(() => setPanel((p) => (p?.kind === 'menu' ? null : p)), 220)
  }
  const keep = () => window.clearTimeout(closeTimer.current)

  const open = panel !== null
  const menuIndex = panel?.kind === 'menu' ? panel.index : -1

  return (
    <>
      <header className={`gnav ${open ? 'gnav--open' : ''} ${mobile ? 'gnav--mobile' : ''}`} onMouseLeave={hoverClose} onMouseEnter={keep}>
        <nav className="gnav__bar" aria-label="Global">
          <Link to="/" className="gnav__logo" aria-label="Apple" onMouseEnter={hoverClose}>
            <AppleLogo />
          </Link>
          <ul className="gnav__list">
            {NAV.map((item, i) => (
              <li key={item.to}>
                <Link to={item.to} className={`gnav__link ${location.pathname.startsWith(item.to) ? 'is-current' : ''}`} onMouseEnter={() => hoverOpen(i)} onFocus={() => setPanel({ kind: 'menu', index: i })} aria-expanded={menuIndex === i}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="gnav__actions">
            <button className="gnav__icon" aria-label="Buscar en apple.com" onClick={() => setPanel((p) => (p?.kind === 'search' ? null : { kind: 'search' }))} onMouseEnter={hoverClose}>
              <SearchIcon />
            </button>
            <button className="gnav__icon" aria-label="Bolsa de compra" onClick={() => setPanel((p) => (p?.kind === 'bag' ? null : { kind: 'bag' }))} onMouseEnter={hoverClose}>
              <BagIcon />
            </button>
            <button className={`gnav__burger ${mobile ? 'is-open' : ''}`} aria-label={mobile ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobile} onClick={() => setMobile((m) => !m)}>
              <span />
              <span />
            </button>
          </div>
        </nav>

        {/* Panel desplegable de escritorio */}
        <div className="flyout" aria-hidden={!open}>
          <div className="flyout__inner" key={panel ? (panel.kind === 'menu' ? `m${panel.index}` : panel.kind) : 'none'}>
            {panel?.kind === 'menu' && (
              <div className="flyout__groups">
                {NAV[panel.index].groups.map((g, gi) => (
                  <div className={`flyout__group ${g.big ? 'flyout__group--big' : ''}`} key={g.title} style={{ '--gi': gi } as React.CSSProperties}>
                    <h2 className="flyout__title">{g.title}</h2>
                    <ul>
                      {g.links.map((l, li) => (
                        <li key={l} style={{ '--li': li } as React.CSSProperties}>
                          <a href={l === 'App Store' ? APP_STORE_URL : '#'} onClick={(e) => l !== 'App Store' && e.preventDefault()}>
                            {l}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {panel?.kind === 'search' && (
              <div className="flyout__search">
                <label className="flyout__searchbox">
                  <SearchIcon />
                  <input ref={searchInput} type="search" placeholder={location.pathname.startsWith('/support') ? 'Search Support' : 'Search apple.com'} />
                </label>
                <h2 className="flyout__title">Quick Links</h2>
                <ul className="flyout__quick">
                  {(location.pathname.startsWith('/support') ? SUPPORT_LINKS : SEARCH_LINKS).map((l, li) => (
                    <li key={l} style={{ '--li': li } as React.CSSProperties}>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        <Arrow />
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {panel?.kind === 'bag' && (
              <div className="flyout__bag">
                <h2 className="flyout__bagtitle">Your Bag is empty.</h2>
                <p className="flyout__bagtext">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Sign in
                  </a>{' '}
                  to see if you have any saved items
                </p>
                <h2 className="flyout__title">My Profile</h2>
                <ul className="flyout__quick flyout__quick--profile">
                  {[
                    ['Orders', 'M3 6.5 8 4l5 2.5v5L8 14l-5-2.5zM3 6.5 8 9l5-2.5M8 9v5'],
                    ['Your Saves', 'M4.5 2.5h7v11L8 11l-3.5 2.5z'],
                    ['Account', 'M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm0 2.2 1.6 2.6h-3.2Zm-2.4 4.1h4.8'],
                    ['Sign in', 'M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm0 2.3a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM4.6 11.7a4.2 4.2 0 0 1 6.8 0'],
                  ].map(([l, d], li) => (
                    <li key={l} style={{ '--li': li } as React.CSSProperties}>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        <svg viewBox="0 0 16 16" aria-hidden="true" className="flyout__picon">
                          <path d={d} />
                        </svg>
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Menú móvil a pantalla completa */}
        <div className="gnav__sheet" aria-hidden={!mobile}>
          <ul>
            {NAV.map((item, i) => (
              <li key={item.to} style={{ '--li': i } as React.CSSProperties}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </header>
      <div className={`gnav-curtain ${open ? 'is-on' : ''}`} onClick={() => setPanel(null)} onMouseEnter={hoverClose} aria-hidden="true" />
      <div className="gnav-spacer" aria-hidden="true" />
    </>
  )
}
