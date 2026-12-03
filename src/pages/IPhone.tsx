import { CtaButton, Footnotes } from '../components/kit'
import { Directory, Essentials, GetToKnow, Lineup, ProductHeader, SignificantOthers, WhyBuy } from '../components/landing'
import { Reveal, Scene } from '../lib/motion'
import './IPhone.css'
import { asset } from '../lib/asset'

const P = (f: string) => asset('apple.com-iphone', `assets-main/${f}`)

export default function IPhone() {
  return (
    <div className="pp page-enter">
      <ProductHeader
        title="iPhone"
        promo={
          <>
            Get up to $195–$685 in credit toward iPhone 17, iPhone Air, or iPhone 17 Pro when you trade in iPhone 13 or higher.*{' '}
            <a href="#" onClick={(e) => e.preventDefault()}>
              Shop iPhone ›
            </a>
          </>
        }
        chapters={[
          { label: 'iPhone 17 Pro', icon: P('nav_iphone_17pro__b8rt659h2ogi_large.png'), to: '/iphone/iphone-17' },
          { label: 'iPhone Air', icon: P('nav_iphone_air__f066mfdfhi62_large.png') },
          { label: 'iPhone 17', icon: P('nav_iphone_17__bx67weh1ur5y_large.png'), to: '/iphone/iphone-17' },
          { label: 'iPhone 17e', icon: P('nav_iphone_17e__dea363vi6ggi_large.png'), isNew: true },
          { label: 'iPhone 16', icon: P('nav_iphone_16__qsxcpuia0oam_large.png') },
          { label: 'Compare', icon: P('nav_compare__e3xurpy671me_large.png') },
          { label: 'Accessories', icon: P('nav_accessories__d0p6sy36eueu_large.png'), to: '/accessories' },
          { label: 'Shop iPhone', icon: P('nav_shop__en8a967ft5km_large.png'), to: '/store' },
          { label: 'iOS', icon: P('nav_ios__e5jic1u960ya_large.png') },
        ]}
      />

      <Lineup
        className="lineup--iphone"
        link={{ label: 'Compare all models' }}
        items={[
          { img: P('iphone_17pro__t1j902iw6kya_large_2x.jpg'), colors: ['#f77e2d', '#2f3542', '#e3e4e6'], name: 'iPhone 17 Pro', desc: 'Innovative design for ultimate performance and battery life.', price: 'From $1099 or $45.79/mo. for 24 mo.¹⁰', ctas: [{ label: 'Learn more', to: '/iphone/iphone-17' }, { label: 'Buy', kind: 'link' }] },
          { img: P('iphone_air__b5qmgl05ojyq_large_2x.jpg'), colors: ['#c6dbe6', '#efe7d6', '#e3e4e6', '#1d1d1f'], name: 'iPhone Air', desc: 'The thinnest iPhone ever. With the power of pro inside.', price: 'From $999 or $41.62/mo. for 24 mo.¹⁰' },
          { img: P('iphone_17__fb1277oq3eaa_large_2x.jpg'), colors: ['#d9d0ea', '#a8b89a', '#a5bcd6', '#f5f5f7', '#1d1d1f'], name: 'iPhone 17', desc: 'Even more delightful. Even more durable.', price: 'From $799 or $33.29/mo. for 24 mo.¹⁰', ctas: [{ label: 'Learn more', to: '/iphone/iphone-17' }, { label: 'Buy', kind: 'link' }] },
          { img: P('iphone_17e__cq5ygzct314y_large_2x.jpg'), colors: ['#f5d6dc', '#f5f5f7', '#1d1d1f'], isNew: true, name: 'iPhone 17e', desc: 'Feature stacked. Value packed.', price: 'From $599 or $24.95/mo. for 24 mo.¹⁰' },
          { img: P('iphone_16__b6tkv86m2gc2_large_2x.jpg'), colors: ['#5f6cc5', '#b9dccf', '#f1c6d6', '#f5f5f7', '#1d1d1f'], name: 'iPhone 16', desc: 'Amazing performance. Durable design.', price: 'From $699 or $29.12/mo. for 24 mo.¹⁰' },
        ]}
      />

      <section className="pp-section tour-sec">
        <Reveal as="h2" className="pp-h2">
          Take a closer look.
        </Reveal>
        <Scene className="tour">
          <img src={P('guided_tour__e70yvshmbb2i_large_2x.jpg')} alt="Guía de iPhone 17 Pro, iPhone Air e iPhone 17" />
          <Reveal className="tour__copy" stagger={100}>
            <h3 className="stagger-item">
              A Guided Tour of
              <br />
              iPhone 17 Pro, iPhone Air,
              <br />
              and iPhone 17
            </h3>
            <span className="stagger-item">
              <CtaButton label="Take the tour" kind="dark" to="/iphone/iphone-17" small />
            </span>
          </Reveal>
        </Scene>
      </section>

      <WhyBuy
        title="Why Apple is the best place to buy iPhone."
        link={{ label: 'Shop iPhone', to: '/store' }}
        items={[
          { eyebrow: 'Apple Trade In', title: 'Save on a new iPhone with a trade-in.', sub: 'Get up to $195–$685 in credit toward iPhone 17, iPhone Air, or iPhone 17 Pro when you trade in iPhone 13 or higher.*', img: P('trade_in__d4dobu5egm0y_large_2x.jpg') },
          { eyebrow: 'Ways to Buy', title: 'Pay over time, interest-free.', sub: 'When you choose to check out at Apple with Apple Card Monthly Installments.¹¹', img: P('buy__gdo4oaj4ekmm_large.jpg') },
          { eyebrow: 'Carrier Deals at Apple', title: 'Get up to $830–$1100 in credit on a new iPhone.', sub: 'Explore deals that accept eligible trade-in devices in any condition — and some that don’t require a trade-in at all.¹²', img: P('carrier__dllu07ktiuaa_large_2x.jpg') },
          { eyebrow: 'Personal Setup', title: 'Meet your new iPhone with Personal Setup.', sub: 'Jump into online sessions with a Specialist to set up your device and discover new features.', img: P('setup__d177om0fsqs2_large_2x.jpg') },
          { eyebrow: 'Shop with a Specialist', title: 'Shop one on one with a Specialist.', sub: 'Online or in a store.', img: P('specialist__bxk6m5pp2k3m_large_2x.jpg') },
          { eyebrow: 'Delivery and Pickup', title: 'Get flexible delivery and easy pickup.', sub: 'Choose two-hour delivery from an Apple Store, free delivery, or easy pickup options.', img: P('deliver__by32yxmh41ma_large.jpg') },
          { eyebrow: 'Apple Store App', title: 'Shop in the Apple Store app.', sub: 'Get a personalized experience.', img: P('app__evu5fxqoamye_large.jpg') },
        ]}
      />

      <GetToKnow
        title="Get to know iPhone."
        items={[
          {
            eyebrow: 'Innovation',
            title: 'Beautiful and durable, by design.',
            img: P('innovation__fmir5mp9zpay_large.jpg'),
            modal: [
              { text: <><b>A new kind of design.</b> Forged aluminum unibody built for performance, with a Ceramic Shield front that is tougher than any smartphone glass.</>, img: P('modal_innovation__d4y6s6jahd8i_large.jpg') },
              { text: <><b>Stunning displays.</b> ProMotion up to 120Hz and our brightest display ever, so everything looks great inside and out.</>, img: P('modal_stunning__bywf285rkqj6_large.jpg') },
            ],
          },
          {
            eyebrow: 'Cutting-Edge Cameras',
            title: 'Picture your best photos and videos.',
            img: P('camera__dez4cvpw83sm_large.jpg'),
            modal: [
              { text: <><b>Get closer than ever.</b> The longest optical zoom on iPhone brings faraway subjects into crisp detail.</>, img: P('modal_zoom__ehbous4wk5si_large.jpg') },
              { text: <><b>Every shot, shareable.</b> Shoot, edit, and share without missing a moment.</>, img: P('modal_share__eguowu1jbus2_large.jpg') },
            ],
          },
          {
            eyebrow: 'Chip and Battery Life',
            title: 'Fast that lasts.',
            img: P('chip__fh5j5on49p2e_large.jpg'),
            modal: [
              { text: <><b>Power for whatever’s next.</b> The A19 Pro chip delivers the biggest leap in graphics performance yet.</>, img: P('modal_power__eei2l6rul8qe_large.jpg') },
              { text: <><b>All-day battery life.</b> And then some.</>, img: P('modal_long_lasting__fm21vrmzu5u2_large.jpg') },
            ],
          },
          {
            eyebrow: 'iOS and Apple Intelligence',
            title: 'New look. Even more magic.',
            img: P('ios__8z58j1o80yqi_large.jpg'),
            modal: [
              { text: <><b>A fresh new look.</b> Liquid Glass brings more personality to your Home Screen and apps.</>, img: P('modal_new__fejznl4gwymy_large.jpg') },
              { text: <><b>Visual intelligence.</b> Learn more about what’s on your screen and around you.</>, img: P('modal_visual_intelligence__fdoh634ydsqe_large.jpg') },
              { text: <><b>Clean Up.</b> Remove distractions from your photos with a tap.</>, img: P('modal_clean_up__d1yag8xd7iye_large.jpg') },
            ],
          },
          {
            eyebrow: 'Environment',
            title: 'Designed with the earth in mind.',
            img: P('environment__c8tpot4ti2qa_large.jpg'),
            modal: [
              { text: <><b>Recycled materials.</b> More recycled content than ever before.</>, img: P('modal_recycle__c7ap7sj8f526_large.jpg') },
              { text: <><b>Fiber-based packaging.</b> 100 percent fiber-based packaging.</>, img: P('modal_packaging__bscmhs9fjdhy_large.jpg') },
            ],
          },
          {
            eyebrow: 'Privacy',
            title: 'Your data. Just where you want it.',
            img: P('privacy__cv4ztv5gebyq_large.jpg'),
            modal: [{ text: <><b>Privacy is built in.</b> iPhone is designed to protect your information and give you control over what you share.</>, img: P('modal_privacy__e7dubfc08ywm_large.jpg') }],
          },
          {
            eyebrow: 'Peace of Mind',
            title: 'Helpful safety features. Just in case.',
            img: P('safety__grtwyqpan8yi_large.jpg'),
            modal: [{ text: <><b>Help when you need it.</b> Crash Detection, Emergency SOS via satellite, and Check In are there when it matters.</>, img: P('modal_reassurance__lb9dnka9vqai_large.jpg') }],
          },
          {
            eyebrow: 'Built to Last',
            title: 'Made to go the distance.',
            img: P('designed-to_last__f60bwgep88ya_large.jpg'),
            modal: [{ text: <><b>Designed for longevity.</b> Durable materials and years of software updates.</>, img: P('modal_last__d33bqh7vdo6e_large.jpg') }],
          },
          {
            eyebrow: 'Getting Started',
            title: 'Easy to switch. Easy to start.',
            img: P('getting_started__c6vq76n4ufu6_large.jpg'),
            modal: [{ text: <><b>Move your stuff over.</b> Transfer photos, contacts, and more from your old phone in a few steps.</>, img: P('modal_transfer__ftzf1qj15tu2_large.jpg') }],
          },
        ]}
      />

      <Essentials
        title="iPhone essentials."
        link={{ label: 'All iPhone accessories', to: '/accessories' }}
        items={[
          { title: 'iPhone accessories', sub: 'Protect and personalize your iPhone with fresh accessories like colorful cases, the Crossbody Strap, and more.', img: P('accessories__ghgqo4vsxcqe_large_2x.jpg'), link: { label: 'Shop iPhone accessories', to: '/accessories' } },
          { title: 'AirTag', sub: 'Now with a 50% louder speaker and up to a 1.5x greater Precision Finding range, it’s easier than ever to keep track of what matters.', img: P('airtag_accessories__kpd2m3mfy4ia_large_2x.jpg'), link: { label: 'Buy' }, isNew: true },
        ]}
      />

      <SignificantOthers
        white={false}
        items={[
          { title: 'iPhone and Mac', text: 'With iPhone Mirroring, you can view your iPhone screen on your Mac and control it without picking up your phone. Continuity features also let you answer calls or messages right from your Mac. You can even copy images, video, or text from your iPhone and paste it all into a different app on your Mac. And with iCloud, you can access your files from either device.', img: P('mac__e1itm725bz8m_large_2x.jpg') },
          { title: 'iPhone and Apple Watch', text: 'Misplaced your iPhone? The latest Apple Watch models can show you its approximate distance and direction. To set up a group photo on your iPhone, join the group and use Apple Watch as a viewfinder to snap the shot.', img: P('watch__co62o3s4jn6u_large_2x.jpg') },
          { title: 'iPhone and AirPods', text: 'Set up AirPods on iPhone with just a tap. You’ll love Adaptive Audio, which automatically tailors the noise control for you to provide the best listening experience across different environments.', img: P('airpods__bz9s5pwm8j6u_large_2x.jpg') },
        ]}
      />

      <Directory
        title="iPhone"
        cols={[
          { label: 'Explore iPhone', big: true, links: ['Explore All iPhone', { label: 'iPhone 17 Pro', to: '/iphone/iphone-17' }, 'iPhone Air', { label: 'iPhone 17', to: '/iphone/iphone-17' }, 'iPhone 17e', 'iPhone 16'], extra: ['Compare iPhone', 'Switch from Android'] },
          { label: 'Shop iPhone', links: [{ label: 'Shop iPhone', to: '/store' }, { label: 'iPhone Accessories', to: '/accessories' }, 'Apple Trade In', 'Carrier Deals at Apple', 'Financing', 'Personal Setup'] },
          { label: 'More from iPhone', links: [{ label: 'iPhone Support', to: '/support' }, 'AppleCare', 'iOS 26', 'Apple Intelligence', 'Apps by Apple', 'iPhone Privacy', 'Better with Mac', 'iCloud+', 'Wallet, Pay, Card', 'Siri'] },
        ]}
      />

      <Footnotes
        items={[
          '* Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit.',
          '10. Pricing includes a $30 connectivity discount that requires carrier activation. Financing available to qualified customers, subject to credit approval.',
          '11. Apple Card Monthly Installments (ACMI) is a 0% APR payment option that is only available if you select it at checkout in the U.S.',
          '12. Carrier deals require activation and a qualifying plan.',
        ]}
      />
    </div>
  )
}
