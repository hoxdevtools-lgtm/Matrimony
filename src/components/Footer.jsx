import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const columns = [
  {
    title: 'Help & Support',
    items: ['Contact Us', 'Feedback', 'FAQs', 'Safety Tips', 'Report a Profile'],
  },
  {
    title: 'Information',
    items: ['About Us', 'Awards', 'Success Stories', 'Payment Options', 'Careers', 'Media Room'],
  },
  {
    title: 'Our Services',
    items: ['Assisted Service', 'Elite Kalyanam', 'Retail Outlets', 'Jathakam Matching'],
  },
  {
    title: 'Wedding Services',
    items: ['Wedding Venues', 'Wedding Photographers', 'Caterers & Sadya', 'Bridal Makeup'],
  },
]

export default function Footer() {
  const { showToast, t } = useApp()
  const soon = () => showToast('Coming soon in the full version')

  return (
    <footer className="mt-auto">
      {/* About strip */}
      <div className="border-t border-neutral-200 bg-panel">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h3 className="text-sm font-black text-brand-700">About KeralaKalyanam</h3>
          <p className="mt-2 max-w-4xl text-xs leading-relaxed text-inkmute">
            KeralaKalyanam is a trusted matrimony service built exclusively for Malayalees across
            Kerala and around the world. Every profile is mobile-verified, and our purpose is
            simple — helping families find happy, lasting marriages with the respect and privacy a
            life decision deserves.
          </p>
        </div>
      </div>

      {/* Link columns */}
      <div className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-black uppercase tracking-wide text-ink">{col.title}</h4>
              <ul className="mt-3.5 space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <button onClick={soon} className="text-xs text-inkmute transition hover:text-saffron-600">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-brand-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-center text-[11px] font-bold sm:text-left">
              {t(
                'This platform is strictly for matrimonial purposes only. It is not a dating website.',
                'ഈ പ്ലാറ്റ്ഫോം വിവാഹ ആവശ്യങ്ങൾക്ക് മാത്രമുള്ളതാണ്. ഇതൊരു ഡേറ്റിംഗ് വെബ്സൈറ്റ് അല്ല.'
              )}
            </p>
            <div className="flex items-center gap-3">
              {['Facebook', 'Instagram', 'YouTube'].map((s) => (
                <button key={s} onClick={soon} className="text-[11px] text-white/80 transition hover:text-white">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 border-t border-white/20 pt-3 text-center text-[11px] text-white/70">
            © 2026 Kerala Kalyanam (demo). All rights reserved. ·{' '}
            <Link to="/register" className="font-bold text-white hover:underline">
              Register Free
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
