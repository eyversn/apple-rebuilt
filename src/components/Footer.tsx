import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

type Col = { heading: string; links: { label: string; to?: string }[] }[]

const COLUMNS: Col[] = [
  [
    {
      heading: 'Shop and Learn',
      links: [
        { label: 'Store', to: '/store' },
        { label: 'Mac', to: '/mac' },
        { label: 'iPad', to: '/ipad' },
        { label: 'iPhone', to: '/iphone' },
        { label: 'Watch', to: '/watch' },
        { label: 'Vision', to: '/vision' },
        { label: 'AirPods', to: '/airpods' },
        { label: 'TV & Home', to: '/tv-home' },
        { label: 'AirTag' },
        { label: 'Accessories', to: '/accessories' },
        { label: 'Gift Cards' },
      ],
    },
    { heading: 'Apple Wallet', links: [{ label: 'Wallet' }, { label: 'Apple Card' }, { label: 'Apple Pay' }, { label: 'Apple Cash' }] },
  ],
  [
    { heading: 'Account', links: [{ label: 'Manage Your Apple Account' }, { label: 'Apple Store Account' }, { label: 'iCloud.com' }] },
    {
      heading: 'Entertainment',
      links: [
        { label: 'Apple One', to: '/entertainment' },
        { label: 'Apple TV', to: '/entertainment' },
        { label: 'Apple Music', to: '/entertainment' },
        { label: 'Apple Arcade', to: '/entertainment' },
        { label: 'Apple Fitness+', to: '/entertainment' },
        { label: 'Apple News+', to: '/entertainment' },
        { label: 'Apple Podcasts', to: '/entertainment' },
        { label: 'Apple Books', to: '/entertainment' },
        { label: 'App Store', to: `${import.meta.env.BASE_URL}app-store/index.html` },
      ],
    },
  ],
  [
    {
      heading: 'Apple Store',
      links: [
        { label: 'Find a Store' },
        { label: 'Genius Bar' },
        { label: 'Today at Apple' },
        { label: 'Group Reservations' },
        { label: 'Apple Camp' },
        { label: 'Apple Store App' },
        { label: 'Certified Refurbished' },
        { label: 'Apple Trade In' },
        { label: 'Financing' },
        { label: 'Carrier Deals at Apple' },
        { label: 'Order Status' },
        { label: 'Shopping Help', to: '/support' },
      ],
    },
  ],
  [
    { heading: 'For Business', links: [{ label: 'Apple and Business' }, { label: 'Shop for Business' }] },
    { heading: 'For Education', links: [{ label: 'Apple and Education' }, { label: 'Shop for K-12' }, { label: 'Shop for College' }] },
    { heading: 'For Healthcare', links: [{ label: 'Apple and Healthcare' }] },
    { heading: 'For Government', links: [{ label: 'Apple and Government' }, { label: 'Shop for Veterans and Military' }, { label: 'Shop for State and Local Employees' }, { label: 'Shop for Federal Employees' }] },
  ],
  [
    { heading: 'Apple Values', links: [{ label: 'Accessibility' }, { label: 'Education' }, { label: 'Environment' }, { label: 'Inclusion and Diversity' }, { label: 'Privacy' }, { label: 'Racial Equity and Justice' }, { label: 'Supply Chain Innovation' }] },
    { heading: 'About Apple', links: [{ label: 'Newsroom' }, { label: 'Apple Leadership' }, { label: 'Career Opportunities' }, { label: 'Investors' }, { label: 'Ethics & Compliance' }, { label: 'Events' }, { label: 'Contact Apple' }] },
  ],
]

function FooterLink({ label, to }: { label: string; to?: string }) {
  // Las páginas estáticas (.html) se abren como enlace normal, fuera del router
  if (to?.endsWith('.html')) return <a href={to}>{label}</a>
  return to ? (
    <Link to={to}>{label}</Link>
  ) : (
    <a href="#" onClick={(e) => e.preventDefault()}>
      {label}
    </a>
  )
}

export default function Footer() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <footer className="gfoot">
      <div className="gfoot__inner">
        <p className="gfoot__edu">
          Proyecto educativo sin relación con Apple Inc. Diseño, textos e imágenes pertenecen a Apple Inc. y se usan solo con fines de aprendizaje.
        </p>

        <div className="gfoot__cols">
          {COLUMNS.map((col, ci) => (
            <div className="gfoot__col" key={ci}>
              {col.map((sec) => (
                <section className={`gfoot__sec ${open === sec.heading ? 'is-open' : ''}`} key={sec.heading}>
                  <h3>
                    <button onClick={() => setOpen((o) => (o === sec.heading ? null : sec.heading))} aria-expanded={open === sec.heading}>
                      {sec.heading}
                    </button>
                  </h3>
                  <ul>
                    {sec.links.map((l) => (
                      <li key={l.label}>
                        <FooterLink {...l} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ))}
        </div>

        <p className="gfoot__shop">
          More ways to shop:{' '}
          <a href="#" onClick={(e) => e.preventDefault()}>
            Find an Apple Store
          </a>{' '}
          or{' '}
          <a href="#" onClick={(e) => e.preventDefault()}>
            other retailer
          </a>{' '}
          near you. Or call <a href="#" onClick={(e) => e.preventDefault()}>1-800-MY-APPLE</a> (1-800-692-7753).
        </p>

        <div className="gfoot__legal">
          <p>Copyright © 2026 Apple Inc. All rights reserved.</p>
          <ul>
            {['Privacy Policy', 'Terms of Use', 'Sales and Refunds', 'Legal', 'Site Map'].map((l) => (
              <li key={l}>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <p className="gfoot__locale">United States</p>
        </div>
      </div>
    </footer>
  )
}
