import { useApp } from '../context/AppContext'
import { CrownIcon, XIcon, CheckIcon } from './Icons'

export default function PremiumModal({ open, onClose }) {
  const { showToast } = useApp()
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        className="fade-up w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-gradient-to-br from-brand-700 to-brand-900 px-7 pb-8 pt-7 text-center">
          <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-1.5 text-white/70 transition hover:bg-white/10" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rating/20 ring-1 ring-rating/50">
            <CrownIcon className="w-7 h-7 text-rating" />
          </div>
          <h3 className="mt-4 text-2xl font-black text-white">Chat is a Premium feature</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Upgrade to contact matches directly. Conversations on KeralaKalyanam are private,
            respectful, and family-friendly.
          </p>
        </div>
        <div className="px-7 py-6">
          <ul className="space-y-3">
            {['Send unlimited messages to your matches', 'View verified contact numbers', 'See who viewed your profile'].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-ink/80">
                <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-kmgreen-50 text-kmgreen-600">
                  <CheckIcon className="w-3 h-3" />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              onClose()
              showToast('Coming soon in the full version')
            }}
            className="mt-6 w-full rounded-sm bg-saffron-500 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-saffron-600"
          >
            Upgrade to Premium — ₹999/mo
          </button>
          <button onClick={onClose} className="mt-3 w-full py-1 text-center text-xs font-bold text-inkmute hover:text-brand-700">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  )
}
