import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Carousel, CtaButton, Footnotes } from '../components/kit'
import { Reveal } from '../lib/motion'
import '../styles/product.css'
import './MacBuy.css'
import { asset } from '../lib/asset'

const M = (f: string) => asset('apple.com-mac', `assets/${f}`)
const E = (f: string) => asset('apple.com-entertainment', `assets/${f}`)

const COLORS = [
  { id: 'silver', name: 'Silver', hex: '#e3e4e6' },
  { id: 'blush', name: 'Blush', hex: '#e8c7c9' },
  { id: 'citrus', name: 'Citrus', hex: '#dcd77b' },
  { id: 'indigo', name: 'Indigo', hex: '#4b5674' },
]

type Option = { id: string; title: string; sub?: string; price?: string; bullets?: string[] }
const STORAGE: Option[] = [
  { id: '256', title: '256GB Magic Keyboard', price: '$599' },
  { id: '512', title: '512GB Magic Keyboard with Touch ID', price: '$699' },
]
const TRADEIN: Option[] = [
  { id: 'yes', title: 'Add a trade-in', sub: 'Answer a few questions to get your estimate.' },
  { id: 'no', title: 'No trade-in' },
]
const PAYMENT: Option[] = [
  { id: 'buy', title: 'Buy', bullets: ['Pay with Apple Pay or other payment methods', 'Get 3% Daily Cash back when you pay with Apple Card'] },
  { id: 'finance', title: 'Finance', sub: 'Apple Card Monthly Installments', bullets: ['Financed at 0% APR with Apple Card Monthly Installments', 'Get 3% Daily Cash back up front on the full cost of your Mac'] },
]
const CARE: Option[] = [
  { id: 'plus', title: 'AppleCare+', sub: 'Cover this product only', bullets: ['Unlimited repairs for accidents like drops and spills', '24/7 priority support from Apple experts', 'Certified repairs using genuine Apple parts'] },
  { id: 'one', title: 'AppleCare One', sub: 'Cover multiple products, including this Mac', bullets: ['All the benefits of AppleCare+ for up to 3 products, at one low price', 'Theft and loss coverage for iPhone, iPad, and Apple Watch', 'Add more products anytime for $5.99/mo. each'] },
  { id: 'none', title: 'No AppleCare coverage' },
]

const FAQ = [
  ['I’m switching from a PC to a Mac. Is it easy to set up my new Mac and transfer my files?', 'Yes. Migration Assistant moves your documents, photos and settings from your PC to your new Mac, and a Specialist can walk you through it in a free online Personal Setup session.'],
  ['Does Apple offer any special discounts or promotions to higher education students, parents, and teachers?', 'Yes. College students, their parents, and educators can get special pricing on Mac in the Education Store.'],
  ['What’s the fastest way to get my order, and what are my delivery options?', 'Choose two-hour delivery from an Apple Store in most metros, free standard shipping, or pick up your order at an Apple Store.'],
  ['What are my payment and financing options?', 'Pay with Apple Pay, credit or debit card, or finance with Apple Card Monthly Installments at 0% APR.'],
  ['How does Apple Trade In work?', 'Answer a few questions about your device to get an estimate, then send it in or bring it to a store. The credit is applied to your purchase.'],
  ['What protection does AppleCare offer?', 'AppleCare+ and AppleCare One add unlimited accidental damage repairs, 24/7 priority support, and battery service coverage.'],
  ['Can I return or exchange my Mac?', 'You can return or exchange your Mac within 14 days of receiving it.'],
]

function Step({ id, index, done, enabled, title, tail, children }: { id: string; index: number; done: boolean; enabled: boolean; title: string; tail: string; children: ReactNode }) {
  return (
    <section id={`step-${id}`} className={`step ${enabled ? 'is-enabled' : ''} ${done ? 'is-done' : ''}`} aria-disabled={!enabled} data-index={index}>
      <h2 className="step__title">
        {title} <span>{tail}</span>
      </h2>
      <fieldset disabled={!enabled}>{children}</fieldset>
    </section>
  )
}

function Options({ name, options, value, onChange }: { name: string; options: Option[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="opts" role="radiogroup">
      {options.map((o) => (
        <label key={o.id} className={`opt ${value === o.id ? 'is-on' : ''}`}>
          <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span className="opt__row">
            <span className="opt__title">{o.title}</span>
            {o.price && <span className="opt__price">{o.price}</span>}
          </span>
          {o.sub && <span className="opt__sub">{o.sub}</span>}
          {o.bullets && (
            <ul className="opt__bullets">
              {o.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </label>
      ))}
    </div>
  )
}

function Help({ img, title, text }: { img: string; title: string; text: string }) {
  return (
    <div className="help">
      <img src={img} alt="" loading="lazy" />
      <p>
        <b>{title}</b>
        <br />
        {text}
      </p>
    </div>
  )
}

export default function MacBuy() {
  const [color, setColor] = useState('')
  const [storage, setStorage] = useState('')
  const [keyboard, setKeyboard] = useState('')
  const [trade, setTrade] = useState('')
  const [pay, setPay] = useState('')
  const [care, setCare] = useState('')
  const [faq, setFaq] = useState<number | null>(null)
  const [stuck, setStuck] = useState(false)
  const head = useRef<HTMLDivElement>(null)

  const values = [color, storage, keyboard, trade, pay, care]
  const ids = ['color', 'storage', 'keyboard', 'trade', 'payment', 'care']
  const doneCount = values.findIndex((v) => !v) === -1 ? values.length : values.findIndex((v) => !v)
  const price = storage === '512' ? 699 : 599
  const colorName = COLORS.find((c) => c.id === color)?.name

  // Al elegir, llevar al siguiente paso
  const choose = (setter: (v: string) => void, nextIndex: number) => (v: string) => {
    setter(v)
    window.setTimeout(() => {
      document.getElementById(`step-${ids[nextIndex] ?? 'summary'}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 260)
  }

  useEffect(() => {
    const el = head.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { rootMargin: '-44px 0px 0px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="buy page-enter">
      <div className={`buybar ${stuck ? 'is-on' : ''}`} aria-hidden={!stuck}>
        <div className="buybar__top">
          <span>MacBook Neo</span>
          <span>
            From ${price} or ${(price / 12).toFixed(2)}/mo. for 12 mo.<sup>‡</sup>
          </span>
        </div>
        <div className="buybar__bottom">
          <span>2-hr delivery in most metros ($9)</span>
          <span>Free shipping</span>
          <span>Pick up from Store</span>
        </div>
      </div>

      <header className="buy__head" ref={head}>
        <Reveal stagger={80}>
          <p className="new-label buy__new stagger-item">New</p>
          <h1 className="buy__title stagger-item">Pre-order MacBook Neo</h1>
          <p className="buy__sub stagger-item">
            Available starting 3.11.
            <br />
            From $599 or $49.91/mo. for 12 mo.<sup>‡</sup>
          </p>
        </Reveal>
        <Reveal className="buy__cash" variant="fade" delay={300}>
          Get 3% Daily Cash back with Apple Card. ⊕
        </Reveal>
      </header>

      <div className="buy__layout">
        <aside className="buy__gallery">
          <div className="buy__sticky">
            <Carousel dots label="Galería MacBook Neo">
              {[M('mbn_0cd16ed14_2x.jpg'), asset('apple.com-store', 'assets/store-card-40-macbook-neo-202603.jpg'), asset('apple.com', 'assets/hero_macbook_neo_startframe__c3wbosdplsya_large.jpg')].map((src, i) => (
                <div className="gal" key={src} style={{ '--tint': COLORS.find((c) => c.id === color)?.hex ?? 'transparent' } as React.CSSProperties}>
                  <img src={src} alt={`MacBook Neo ${i + 1}`} />
                </div>
              ))}
            </Carousel>
          </div>
        </aside>

        <div className="buy__steps">
          <Step id="color" index={0} done={!!color} enabled title="Color." tail="Pick your favorite.">
            <p className="step__label">Color{colorName && <span> – {colorName}</span>}</p>
            <div className="swatches" role="radiogroup" aria-label="Color">
              {COLORS.map((c) => (
                <label key={c.id} className={`swatch ${color === c.id ? 'is-on' : ''}`} title={c.name}>
                  <input type="radio" name="color" value={c.id} checked={color === c.id} onChange={() => choose(setColor, 1)(c.id)} />
                  <span style={{ background: c.hex }} />
                </label>
              ))}
            </div>
          </Step>

          <Step id="storage" index={1} done={!!storage} enabled={doneCount >= 1} title="Storage and Touch ID." tail="Choose your configuration.">
            <Options name="storage" options={STORAGE} value={storage} onChange={choose(setStorage, 2)} />
            <Help img={M('support_c5aa9f49c_2x.jpg')} title="Which storage and keyboard option is right for you?" text="Learn about SSD storage and which keyboard option is best for how you will use your Mac." />
          </Step>

          <Step id="keyboard" index={2} done={!!keyboard} enabled={doneCount >= 2} title="Keyboard." tail="Choose your language.">
            <label className="select">
              <select value={keyboard} onChange={(e) => choose(setKeyboard, 3)(e.target.value)}>
                <option value="" disabled>
                  Language
                </option>
                {['English (US)', 'Spanish', 'French', 'Portuguese (Brazil)', 'German'].map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </label>
          </Step>

          <Step id="trade" index={3} done={!!trade} enabled={doneCount >= 3} title="Apple Trade In." tail="Get credit toward your new Mac.">
            <Options name="trade" options={TRADEIN} value={trade} onChange={choose(setTrade, 4)} />
            <Help img={M('trade_in_f0404b799_2x.png')} title="How does trade-in work?" text="Learn how you can save on your order with a trade-in. Or recycle your device for free." />
          </Step>

          <Step id="payment" index={4} done={!!pay} enabled={doneCount >= 4} title="Payment options." tail="Select the one that works for you.">
            <Options name="pay" options={PAYMENT} value={pay} onChange={choose(setPay, 5)} />
          </Step>

          <Step id="care" index={5} done={!!care} enabled={doneCount >= 5} title="AppleCare coverage." tail="Choose your plan.">
            <Options name="care" options={CARE} value={care} onChange={choose(setCare, 6)} />
            <Help img={M('setup_f2645f30d_2x.jpg')} title="How does AppleCare work?" text="Compare the features and coverage of the two AppleCare plans. Fees and deductibles apply." />
          </Step>

          <section id="step-summary" className={`summary ${doneCount === 6 ? 'is-ready' : ''}`}>
            <h2>
              Your new MacBook Neo awaits.
              <br />
              <span>Make it yours.</span>
            </h2>
            <p className="summary__price">
              From ${price}
              <br />
              or ${(price / 12).toFixed(2)}/mo. for 12 mo.<sup>‡</sup>
            </p>
            <a href="#" className="tlink" onClick={(e) => e.preventDefault()}>
              Get 3% Daily Cash with Apple Card
            </a>
            <button className="btn btn--primary summary__go" disabled={doneCount < 6}>
              Continue
            </button>
            <p className="summary__still">
              <b>Still deciding?</b>
              <br />
              Save all your configurations for later, or share them with a friend.
            </p>
            <p className="summary__final">Final price will be calculated in Bag.</p>
          </section>
        </div>

        <ol className="progress" aria-hidden="true">
          {ids.map((id, i) => (
            <li key={id} className={i < doneCount ? 'is-done' : i === doneCount ? 'is-current' : ''} />
          ))}
        </ol>
      </div>

      <section className="setup">
        <Reveal as="h2" className="pp-h2">
          Set up your device with one-on-one
          <br />
          sessions with a Specialist.
        </Reveal>
        <Reveal variant="scale">
          <img src={M('setup_f2645f30d_2x.jpg')} alt="" className="setup__img" />
        </Reveal>
        <Reveal as="p" className="setup__text">
          When you buy directly from Apple, you can get help transferring your data and making the most of your new device with our free online Personal Setup sessions.
        </Reveal>
        <CtaButton label="Learn more about Personal Setup" kind="link" />
      </section>

      <section className="comes">
        <Reveal as="h2" className="pp-h2">
          Your new Mac comes with
          <br />
          so much more.
        </Reveal>
        <Reveal className="comes__grid" stagger={90}>
          {[
            ['chiclet_apple_tv__e3uyhyy0a4sy_large_2x.png', 'Apple TV', '3 free months of original films and series.†'],
            ['chiclet_music__czz4szrg9qc2_large_2x.png', 'Apple Music', '3 free months of all your favorite songs — all ad-free.†'],
            ['chiclet_arcade__pg8i0s94i322_large_2x.png', 'Apple Arcade', '3 free months of incredibly fun, uninterrupted gameplay.†'],
            ['chiclet_news__ftl0tja5yv2i_large_2x.png', 'Apple News+', '3 free months of top stories from leading publications.†'],
          ].map(([img, t, d]) => (
            <div className="comes__item stagger-item" key={t}>
              <img src={E(img)} alt="" />
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="edu">
        <Reveal>
          <h2>Students and educators — save on a new Mac.</h2>
          <p>Get special pricing in the Education Store.</p>
          <CtaButton label="Shop now" kind="link" />
        </Reveal>
      </section>

      <section className="faq">
        <div className="faq__head">
          <h2>Frequently Asked Questions</h2>
        </div>
        {FAQ.map(([q, a], i) => (
          <div className={`acc faq__item ${faq === i ? 'is-open' : ''}`} key={q}>
            <button className="acc__head" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
              {q}
              <span className="acc__chev" aria-hidden="true" />
            </button>
            <div className="acc__body">
              <p>{a}</p>
            </div>
          </div>
        ))}
      </section>

      <Footnotes
        items={[
          '‡ Apple Card Monthly Installments (ACMI) is a 0% APR payment option that is only available if you select it at checkout in the U.S. for eligible products purchased at Apple Store locations, apple.com, the Apple Store app, or by calling 1-800-MY-APPLE.',
          'Δ Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device.',
          '† New and qualified returning subscribers only. Plan automatically renews until cancelled. Restrictions and other terms apply.',
          '1GB = 1 billion bytes and 1TB = 1 trillion bytes; actual formatted capacity less.',
        ]}
      />
    </div>
  )
}
