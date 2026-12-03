import { Footnotes } from '../components/kit'
import { Directory, Essentials, GetToKnow, Lineup, ProductHeader, SignificantOthers, WhyBuy } from '../components/landing'
import { asset } from '../lib/asset'

const I = (f: string) => asset('apple.com-ipad', `assets/${f}`)

export default function IPad() {
  return (
    <div className="pp page-enter">
      <ProductHeader
        title="iPad"
        promo={
          <>
            Buy iPad with education savings.<sup>*</sup>{' '}
            <a href="#" onClick={(e) => e.preventDefault()}>
              Shop ›
            </a>
          </>
        }
        chapters={[
          { label: 'iPad Pro', icon: I('ipad_pro_bd732ab83_2x.png') },
          { label: 'iPad Air', icon: I('ipad_air_1ebbfa37b_2x.png'), isNew: true },
          { label: 'iPad', icon: I('ipad_473e5c831_2x.png') },
          { label: 'iPad mini', icon: I('ipad_mini_f62883aa9_2x.png') },
          { label: 'Compare', icon: I('compare_51cfd77c0_2x.png') },
          { label: 'Apple Pencil', icon: I('apple_pencil_78eb83b97_2x.png') },
          { label: 'Keyboards', icon: I('keyboards_f5cef0366_2x.png') },
          { label: 'Accessories', icon: I('accessories_bf015339a_2x.png'), to: '/accessories' },
          { label: 'iPadOS 26', icon: I('ipados_dc9af9842_2x.png') },
          { label: 'Shop iPad', icon: I('shop_ipad_04978bb75_2x.png'), to: '/store' },
        ]}
      />

      <Lineup
        link={{ label: 'Compare all models' }}
        items={[
          { img: I('ipad_pro_30558c612_2x.png'), colors: ['#2e2c2e', '#e3e4e6'], name: 'iPad Pro', desc: 'The ultimate iPad experience with the most advanced technology.', price: 'From $999 or $83.25/mo. for 12 mo.**' },
          { img: I('ipad_air_ca918354e_2x.png'), colors: ['#3b3b3d', '#b9cfe0', '#d9cfe6', '#e9e1cf'], isNew: true, name: 'iPad Air', desc: 'Serious performance in a thin and light design.', price: 'From $599 or $49.91/mo. for 12 mo.**', ctas: [{ label: 'Learn more' }, { label: 'Pre-order', kind: 'link' }] },
          { img: I('ipad_7fc90e139_2x.png'), colors: ['#5f7aa3', '#e2496c', '#f1d34c', '#e3e4e6'], name: 'iPad', desc: 'The colorful, all-screen iPad for the things you do every day.', price: 'From $349 or $29.08/mo. for 12 mo.**' },
          { img: I('ipad_mini_826e3c489_2x.png'), colors: ['#3b3b3d', '#e3e4e6', '#c9c2df', '#b9cfe0'], name: 'iPad mini', desc: 'The full iPad experience in an ultraportable design.', price: 'From $499 or $41.58/mo. for 12 mo.**' },
        ]}
      />

      <WhyBuy
        title="Why Apple is the best place to buy iPad."
        link={{ label: 'Shop iPad', to: '/store' }}
        items={[
          { eyebrow: 'Ways to Buy', title: 'Pay over time, interest-free.', sub: 'When you choose to check out at Apple with Apple Card Monthly Installments.◊', img: I('acmi_84d3fee31_2x.jpg') },
          { eyebrow: 'Apple Trade In', title: 'Save up to $670 with Apple Trade In.', sub: 'Get credit towards your next iPad when you trade in an eligible device.¹', img: I('trade_in_6308e045a_2x.jpg') },
          { eyebrow: 'Education Pricing', title: 'Save on a new iPad with education pricing.', sub: 'Available to college students and educators.', img: I('education_084b72c59_2x.jpg') },
          { eyebrow: 'Personal Setup', title: 'Meet your new iPad with Personal Setup.', sub: 'Jump into online sessions with a Specialist to set up your device and discover new features.', img: I('setup_ea53470e0_2x.jpg') },
          { eyebrow: 'Shop with a Specialist', title: 'Get help from a Specialist.', sub: 'Shop one on one, online or in a store.', img: I('specialist_dd97dce4f_2x.jpg') },
          { eyebrow: 'Make it yours', title: 'Engrave your iPad for free.', sub: 'Add a mix of emoji, names, and numbers.', img: I('customize_ddca92dd0_2x.jpg') },
          { eyebrow: 'Delivery and Pickup', title: 'Get flexible delivery and easy pickup.', sub: 'Choose two-hour delivery from an Apple Store, free delivery, or easy pickup options.', img: I('deliver_814cdf13a_2x.jpg') },
          { eyebrow: 'Apple Store App', title: 'Shop in the Apple Store app.', sub: 'Get a more personal way to shop.', img: I('app_29b9ef593_2x.jpg') },
        ]}
      />

      <GetToKnow
        title="Get to know iPad."
        items={[
          { eyebrow: 'iPadOS + Apps', title: 'Flexible windowing. A multitasker’s delight.', img: I('fc_ipados_c06ebc35b_2x.jpg') },
          { eyebrow: 'Apple Intelligence', title: 'Effortlessly helpful every day.', img: I('fc_apple_intelligence_8a1f37017_2x.jpg') },
          { eyebrow: 'Productivity', title: 'Your workplace can be any place.', img: I('fc_productivity_6d4820e17_2x.jpg') },
          { eyebrow: 'Creativity', title: 'Take your inner artist out and about.', img: I('fc_creativity_d0c0ccaed_2x.jpg') },
          { eyebrow: 'Learning', title: 'Your classroom can be anywhere.', img: I('fc_learning_ca6673f29_2x.jpg') },
          { eyebrow: 'Entertainment', title: 'Kick back. Tune in. Game on.', img: I('fc_entertainment_4491e2a56_2x.jpg') },
          { eyebrow: 'Apple Pencil', title: 'Dream it up. Jot it down.', img: I('fc_pencil_388579767_2x.jpg') },
        ]}
      />

      <Essentials
        title="iPad essentials."
        items={[
          { title: 'Apple Pencil', sub: 'Dream it up. Jot it down.', img: I('pencil_71f617669_2x.png') },
          { title: 'Keyboards for iPad', sub: 'Type it out. Take it with you.', img: I('keyboard_3bcfa6e14_2x.png'), imgFirst: true },
        ]}
      />

      <SignificantOthers
        items={[
          { title: 'iPad and iPhone', text: 'iPad is perfect for taking the content you capture on iPhone and bringing it to life on an immersive canvas. You can shoot videos and photos on your iPhone and use the large display of your iPad to edit, add animations, and more. You can also pick up wherever you left off with Handoff.', img: I('ipad_iphone_56e01363b_2x.jpg') },
          { title: 'iPad and Mac', text: 'Sketch on your iPad and have it appear instantly on your Mac with Sidecar. Or use your iPad as a second display, so you can work on one screen while you reference the other.', img: I('ipad_mac_615b42202_2x.jpg') },
          { title: 'iPad and Apple Watch', text: 'Use Apple Watch as a remote to take photos on your iPad, and get notifications from your iPad apps right on your wrist.', img: I('ipad_watch_b0e90eebc_2x.jpg') },
        ]}
      />

      <Directory
        title="iPad"
        cols={[
          { label: 'Explore iPad', big: true, links: ['Explore All iPad', 'iPad Pro', 'iPad Air', 'iPad', 'iPad mini', 'Apple Pencil', 'Keyboards'], extra: ['Compare iPad'] },
          { label: 'Shop iPad', links: [{ label: 'Shop iPad', to: '/store' }, { label: 'iPad Accessories', to: '/accessories' }, 'Apple Trade In', 'Financing', 'Personal Setup'] },
          { label: 'More from iPad', links: [{ label: 'iPad Support', to: '/support' }, 'AppleCare', 'iPadOS 26', 'Apple Intelligence', 'Apps by Apple', 'Apple Creator Studio', 'iCloud+', 'Education'] },
        ]}
      />

      <Footnotes
        items={[
          '* Education pricing is available to current and newly accepted college students and their parents, as well as faculty, staff, and homeschool teachers of all grade levels.',
          '** Financing available to qualified customers, subject to credit approval and credit limit, and requires you to select Apple Card Monthly Installments (ACMI) as your payment type at checkout at Apple.',
          '1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit.',
          'Features are subject to change. Some features, applications, and services may not be available in all regions or all languages.',
        ]}
      />
    </div>
  )
}
