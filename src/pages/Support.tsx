import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CtaButton } from '../components/kit'
import { Reveal } from '../lib/motion'
import './Support.css'
import { asset } from '../lib/asset'

const S = (f: string) => asset('apple.com-support', `assets/${f}`)

const PRODUCTS = [
  ['iPhone', 'image-grid-iphone-nav_2x.png', '/iphone'],
  ['Mac', 'image-grid-mac-nav_2x.png', '/mac'],
  ['iPad', 'image-grid-ipad-tn_2x.png', '/ipad'],
  ['Watch', 'image-grid-watch_2x.png', '/watch'],
  ['Vision', 'image-grid-apple-vision-pro_2x.png', '/vision'],
  ['AirPods', 'image-grid-airpods_2x.png', '/airpods'],
  ['Billing', 'image-grid-billing-subscriptions-nav_2x.png', ''],
]

const TOPICS = [
  'If you forgot your Apple Account password',
  'If you forgot your iPhone passcode or your iPhone is disabled',
  'If you want to cancel a subscription from Apple',
  'Update your iPhone or iPad',
  'Find your lost Apple device',
  'Back up your iPhone, iPad, or iPod touch',
  'Transfer data from your previous iPhone to your new iPhone',
  'Check your Apple warranty status',
  'If your Mac doesn’t start up all the way',
  'Pair AirPods with your iPhone',
  'Set up Apple Watch',
  'Request a refund for apps or content that you bought from Apple',
  'Use two-factor authentication for your Apple Account',
  'Get help with Apple Vision Pro',
  'Reset AirPods',
]

export default function Support() {
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const hits = query ? TOPICS.filter((t) => t.toLowerCase().includes(query)) : []

  return (
    <div className="sup page-enter">
      <section className="sup-hero">
        <Reveal variant="scale">
          <img className="sup-hero__logo" src={S('support-home-apple-logo-circle-blue.png')} alt="" />
        </Reveal>
        <Reveal stagger={100}>
          <h1 className="stagger-item">Apple Support</h1>
          <p className="stagger-item">Need help? Start here.</p>
        </Reveal>
        <Reveal as="ul" className="sup-products" stagger={50} variant="fade">
          {PRODUCTS.map(([label, img, to]) => (
            <li className="stagger-item" key={label}>
              <Link to={to || '#'} onClick={(e) => !to && e.preventDefault()}>
                <span>
                  <img src={S(img)} alt="" />
                </span>
                {label}
              </Link>
            </li>
          ))}
        </Reveal>
        <Reveal className="sup-quick" stagger={90}>
          {[
            ['icon-apple-account-password-open.svg', 'Reset Apple Account password'],
            ['icon-receipt-purchase-history.svg', 'View your purchase history'],
            ['icon-calendar-subscription.svg', 'Change a subscription'],
          ].map(([icon, label]) => (
            <a href="#" className="sup-quick__card stagger-item" key={label} onClick={(e) => e.preventDefault()}>
              <img src={S(icon)} alt="" />
              {label}
            </a>
          ))}
        </Reveal>

        <Reveal as="h2" className="sup-h2">
          Search for More Topics
        </Reveal>
        <div className="sup-search">
          <label className="sup-search__box">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.4 15.4 5 5" />
            </svg>
            <input type="search" placeholder="Search Support" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar en Soporte" />
          </label>
          {query && (
            <ul className="sup-search__list" key={query}>
              {hits.length ? (
                hits.map((h, i) => (
                  <li key={h} style={{ '--i': i } as React.CSSProperties}>
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      {h}
                    </a>
                  </li>
                ))
              ) : (
                <li className="sup-search__none">No results. Try a different word.</li>
              )}
            </ul>
          )}
        </div>
      </section>

      <section className="sup-gray">
        <Reveal className="sup-feature" variant="up">
          <img src={S('tile-side-applecare.image.large_2x.png')} alt="Productos Apple con AppleCare" loading="lazy" />
          <div className="sup-feature__copy">
            <h2>Handled with AppleCare</h2>
            <p>Every AppleCare plan provides one-stop service for your Apple products, with quick and easy repairs for accidents like drops and spills. You’re also covered if your iPhone, iPad, or Apple Watch is lost or stolen.</p>
            <CtaButton label="Learn more" kind="link" />
          </div>
        </Reveal>
        <Reveal className="sup-feature sup-feature--rev" variant="up">
          <div className="sup-feature__copy">
            <h2>Apple Repair and Service</h2>
            <p>We can help you find an Apple-certified repair, performed by trusted experts who use genuine Apple parts.</p>
            <CtaButton label="Start a repair" kind="link" />
          </div>
          <img src={S('tile-feature-repair-and-service.image.large_2x.png')} alt="" loading="lazy" />
        </Reveal>

        <Reveal as="h2" className="sup-h2">
          More to Explore
        </Reveal>
        <div className="sup-explore">
          <Reveal className="sup-explore__item">
            <img src={S('tile-feature-round-youtube.png')} alt="" loading="lazy" />
            <h3>Apple Support on YouTube</h3>
            <p>Watch videos to get the most out of the latest features, devices, and services.</p>
            <CtaButton label="Visit Apple Support on YouTube" kind="link" />
          </Reveal>
          <Reveal className="sup-explore__item" delay={120}>
            <img src={S('tile-feature-round-todayatapple.png')} alt="" loading="lazy" />
            <h3>Today at Apple</h3>
            <p>Learn, create, and be inspired in hands-on sessions at your Apple Store.</p>
            <CtaButton label="Sign up" kind="link" />
          </Reveal>
        </div>

        <Reveal className="sup-card sup-card--center">
          <h3>Designing for longevity</h3>
          <p>
            At Apple, we are always working to create the best experience for our customers, which is why we design products that last. Designing for longevity is a company-wide effort, informing our earliest decisions long before the first prototype is built and guided by historical customer-use data and predictions on future usage. It requires striking a balance between durability and repairability while not compromising on safety, security, and privacy.
          </p>
          <p>
            Learn more about Apple’s approach to designing for longevity, which includes access to safe and reliable repairs. <a href="#">View (PDF)</a>
          </p>
        </Reveal>
        <div className="sup-two">
          <Reveal className="sup-card">
            <h3>Beware of counterfeit parts</h3>
            <p>
              Some counterfeit and third party power adapters and batteries may not be designed properly and could result in safety issues. To ensure you receive a genuine Apple battery during a battery replacement, we recommend visiting an <a href="#">Apple Store</a> or <a href="#">Apple Authorized Service Provider</a>. If you need a replacement adapter to charge your Apple device, we recommend getting an Apple power adapter.
            </p>
            <p>Also non-genuine replacement displays may have compromised visual quality and may fail to work correctly. Apple-certified screen repairs are performed by trusted experts who use genuine Apple parts.</p>
          </Reveal>
          <Reveal className="sup-card" delay={120}>
            <img className="sup-card__icon" src={S('nav-icon-giftcard_2x.svg')} alt="" />
            <h3>Be aware of gift card scams</h3>
            <p>Be aware of scams involving Apple Gift Cards, App Store & iTunes Gift Cards, and Apple Store Gift Cards.</p>
            <CtaButton label="Learn more" kind="link" />
          </Reveal>
        </div>
      </section>

      <section className="sup-programs">
        <Reveal stagger={60} variant="fade">
          <h2 className="stagger-item">Apple Service Programs</h2>
          {['Mac mini Service Program for No Power Issue', 'iPhone 14 Plus Service Program for Rear Camera Issue', '15-inch MacBook Pro Battery Recall Program'].map((p) => (
            <a href="#" key={p} className="stagger-item" onClick={(e) => e.preventDefault()}>
              {p}
            </a>
          ))}
          <span className="stagger-item">
            <CtaButton label="See all programs" kind="link" />
          </span>
        </Reveal>
      </section>
    </div>
  )
}
