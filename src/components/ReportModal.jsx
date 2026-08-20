import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { XIcon } from './Icons'

const REASONS = [
  'Fake or duplicate profile',
  'Inappropriate photos or content',
  'Already married / engaged',
  'Asking for money or gifts',
  'Abusive or disrespectful behaviour',
  'Other',
]

export default function ReportModal({ open, onClose, profile }) {
  const { showToast } = useApp()
  const [reason, setReason] = useState('')
  const [block, setBlock] = useState(false)
  if (!open) return null

  const submit = () => {
    if (!reason) {
      showToast('Please select a reason')
      return
    }
    onClose()
    setReason('')
    setBlock(false)
    showToast(
      block
        ? 'Profile reported and blocked. Our safety team will review within 24 hours.'
        : 'Thank you. Our safety team will review this within 24 hours.'
    )
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div className="fade-up w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative border-b border-neutral-100 px-6 py-4">
          <h3 className="text-lg font-black text-brand-700">Report this profile</h3>
          <p className="text-xs text-inkmute">
            Reports about {profile.name.replace('Dr. ', '').split(' ')[0]} are confidential — they will not be notified.
          </p>
          <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-1.5 text-inkmute transition hover:bg-panel" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="px-6 py-5">
          <div className="space-y-1.5">
            {REASONS.map((r) => (
              <label key={r} className={`flex cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-2.5 text-sm font-bold transition ${
                reason === r ? 'border-saffron-500 bg-saffron-50 text-brand-700' : 'border-neutral-200 text-ink/70 hover:border-saffron-300'
              }`}>
                <input
                  type="radio"
                  name="report-reason"
                  checked={reason === r}
                  onChange={() => setReason(r)}
                  className="accent-saffron-500"
                />
                {r}
              </label>
            ))}
          </div>
          <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-sm font-bold text-ink/70">
            <input type="checkbox" checked={block} onChange={(e) => setBlock(e.target.checked)} className="accent-blood" />
            Also block this profile from contacting me
          </label>
          <button
            onClick={submit}
            className="mt-5 w-full rounded-sm bg-blood py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:brightness-110"
          >
            Submit Report
          </button>
        </div>
      </div>
    </div>
  )
}
