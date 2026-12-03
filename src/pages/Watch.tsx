import { CtaButton, Footnotes } from '../components/kit'
import { Directory, GetToKnow, Lineup, ProductHeader, SignificantOthers, WhyBuy } from '../components/landing'
import { Reveal } from '../lib/motion'
import { asset } from '../lib/asset'

const W = (f: string) => asset('apple.com-watch', `assets/${f}`)

export default function Watch() {
  return (
    <div className="pp page-enter">
      <ProductHeader
        title="Apple Watch"
        navFirst
        promo={
          <>
            Get 3 months of Apple Fitness+ when you buy any Apple Watch.<sup>1</sup>{' '}
            <a href="#" onClick={(e) => e.preventDefault()}>
              Shop Apple Watch ›
            </a>
          </>
        }
        chapters={[
          { label: 'Apple Watch Series 11', icon: W('watch_s11_f3d43534c.svg') },
          { label: 'Apple Watch SE 3', icon: W('watch_se_5af4fbe6c.svg') },
          { label: 'Apple Watch Ultra 3', icon: W('watch_ultra_c6d26b96b.svg') },
          { label: 'Apple Watch Nike', icon: W('watch_nike_095f6983c.svg') },
          { label: 'Apple Watch Hermès', icon: W('watch_hermes_e6bd784c6.svg') },
          { label: 'Compare', icon: W('compare_watch_6b6259c4a.svg') },
          { label: 'Bands', icon: W('watch_bands_0e3eb7a2d.svg'), isNew: true },
          { label: 'Accessories', icon: W('accessories_watch_6ad7b5f53.svg'), to: '/accessories' },
          { label: 'Apple Fitness+', icon: W('fitness_plus_5e817af2a.svg'), to: '/entertainment' },
          { label: 'Shop Watch', icon: W('shop_watch_4b61b477b.svg'), to: '/store' },
          { label: 'watchOS 26', icon: W('watchos_cfaae638b.svg') },
        ]}
      />

      <Lineup
        title={null}
        white
        className="lineup--watch"
        items={[
          { img: W('s11_01ae61a6b_2x.png'), colors: ['#8e8e93', '#e3e4e6', '#f0d9c8', '#1d1d1f', '#c9c9cb', '#e6cfa8', '#4a4a4c'], name: 'Apple Watch Series 11', desc: 'The ultimate way to watch your health.', price: 'From $399 or $33.25/mo. for 12 mo.*' },
          { img: W('se_32690d524_2x.png'), colors: ['#2e3642', '#efe8dc'], name: 'Apple Watch SE 3', desc: 'Essential health features at a great value.', price: 'From $249 or $20.75/mo. for 12 mo.*' },
          { img: W('u3_cd8a65060_2x.png'), colors: ['#c7c2b8', '#1d1d1f'], name: 'Apple Watch Ultra 3', desc: 'The ultimate sports and adventure watch.', price: 'From $799 or $66.58/mo. for 12 mo.*' },
        ]}
      />

      <WhyBuy
        title="Why Apple is the best place to buy Apple Watch."
        link={{ label: 'Shop Apple Watch', to: '/store' }}
        items={[
          { eyebrow: 'Financing', title: 'Pay over time, interest-free.', sub: 'When you choose to check out at Apple with Apple Card Monthly Installments.◊', img: W('acmi_921e5211f_2x.jpg') },
          { eyebrow: 'Apple Trade In', title: 'Save on a new Apple Watch with a trade-in.', sub: 'Get up to $150 in credit toward your next Apple Watch when you trade in an eligible device.²', img: W('trade_in_d7fa0dfa7_2x.jpg') },
          { eyebrow: 'Delivery and Pickup', title: 'Get your order quickly and easily.', sub: 'Choose two-hour delivery from an Apple Store, free delivery, or easy pickup options.', img: W('delivery_and_pickup_2a582422f_2x.jpg') },
          { eyebrow: 'Personal Setup', title: 'Make the most of your Apple Watch with an online session.', sub: 'Talk one on one with a Specialist to set up your device and discover new features.', img: W('personal_setup_df47efc29_2x.jpg') },
          { eyebrow: 'Shop with a Specialist', title: 'Shop one on one with a Specialist.', sub: 'Online or in a store.', img: W('specialist_d8f9b87dc_2x.jpg') },
          { eyebrow: 'Apple Store App', title: 'Shop in the Apple Store app.', sub: 'Get a personalized experience.', img: W('store_app_fba803b7c_2x.jpg') },
        ]}
      />

      <GetToKnow
        title="Get to know Apple Watch."
        items={[
          { eyebrow: 'Health', title: 'Knows you. Insights and out.', img: W('health_a1aa3fe20_2x.jpg') },
          { eyebrow: 'Fitness', title: 'Miles of motivation.', img: W('fitness_5ccf40750_2x.jpg') },
          { eyebrow: 'Safety', title: 'Keep help close at hand.', img: W('safety_b3e0fe93f_2x.jpg'), dark: false },
          { eyebrow: 'Apple Watch Ultra 3', title: 'The ultimate sports and adventure watch.', img: W('adventure_288752e07_2x.jpg'), dark: false },
          { eyebrow: 'Connectivity', title: 'Stay in touch. Even without your phone.', img: W('connectivity_1b2847a72_2x.jpg') },
          { eyebrow: 'Personalization', title: 'Make it you. Then make it new.', img: W('personalization_186f896b8_2x.jpg') },
          { eyebrow: 'Apple Watch and iPhone', title: 'Better together.', img: W('watch_and_iphone_44eb2d765_2x.jpg') },
          { eyebrow: 'Apple Watch For Your Kids', title: 'Peace of mind for parents.', img: W('family_setup_b699b4a34_2x.jpg') },
        ]}
      />

      <section className="pp-section" style={{ paddingTop: 30 }}>
        <Reveal className="pp-headrow">
          <h2 className="pp-h2">Apple Watch essentials.</h2>
          <CtaButton label="All Apple Watch accessories" kind="link" to="/accessories" />
        </Reveal>
        <Reveal className="wide-card" variant="scale">
          <div className="wide-card__copy">
            <h3>Color the moment.</h3>
            <p>Explore the latest bands in fresh shades, styles, and materials.</p>
            <CtaButton label="Shop Apple Watch bands" kind="link" />
          </div>
          <img src={W('essentials_319dfa557_2x.jpg')} alt="Correas de Apple Watch de colores" loading="lazy" />
        </Reveal>
      </section>

      <SignificantOthers
        title="Made for each other."
        white={false}
        items={[
          { title: 'Apple Watch and iPhone', text: 'Combining Apple Watch and iPhone opens up a world of features that make each device better. You can do things like create a custom route with Maps on your iPhone, then download it to your watch to use anytime. Or start a cycling workout on your watch and see your metrics automatically appear as a Live Activity on your iPhone.', img: W('watch_and_iphone_29edc556d_2x.jpg') },
          { title: 'Apple Watch and AirPods', text: 'Pair your AirPods with Apple Watch and listen to music, podcasts, and audiobooks right from your wrist — no iPhone needed.', img: W('watch_and_airpods_4ec568d10_2x.jpg') },
          { title: 'Apple Watch and Apple Fitness+', text: 'See your real-time metrics from Apple Watch on screen during every Fitness+ workout, and close your rings with motivating trainers.', img: W('watch_and_fitness_plus_95eb42860_2x.jpg') },
        ]}
      />

      <Directory
        title="Apple Watch"
        cols={[
          { label: 'Explore Watch', big: true, links: ['Explore All Apple Watch', 'Apple Watch Series 11', 'Apple Watch SE 3', 'Apple Watch Ultra 3', 'Apple Watch Nike', 'Apple Watch Hermès'], extra: ['Compare Watch', 'Why Apple Watch'] },
          { label: 'Shop Watch', links: [{ label: 'Shop Apple Watch', to: '/store' }, 'Apple Watch Bands', { label: 'Apple Watch Accessories', to: '/accessories' }, 'Apple Trade In', 'Financing', 'Personal Setup'] },
          { label: 'More from Watch', links: [{ label: 'Apple Watch Support', to: '/support' }, 'AppleCare', 'watchOS 26', 'Apple Watch For Your Kids', 'Apps by Apple', { label: 'Apple Fitness+', to: '/entertainment' }] },
        ]}
      />

      <Footnotes
        items={[
          '* Financing available to qualified customers, subject to credit approval and credit limit, and requires you to select Apple Card Monthly Installments (ACMI) as your payment type at checkout at Apple.',
          '1. Offer available to new subscribers who purchase an eligible device. Plan automatically renews until cancelled. Restrictions and other terms apply.',
          '2. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device.',
          'Apple Watch is not a medical device. Some features may not be available in all regions.',
        ]}
      />
    </div>
  )
}
