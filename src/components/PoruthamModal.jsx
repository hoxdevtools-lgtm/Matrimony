import { useState } from 'react'
import { STARS, checkPorutham } from '../data/profiles'
import { CheckIcon, XIcon } from './Icons'

export default function PoruthamModal({ open, onClose, profile }) {
  const [myStar, setMyStar] = useState('Thiruvonam')
  const [result, setResult] = useState(null)
  if (!open) return null

  const run = () => setResult(checkPorutham(myStar, profile.star))

  const toneClass = {
    good: 'bg-kmgreen-50 text-kmgreen-700 ring-kmgreen-500/40',
    ok: 'bg-saffron-50 text-saffron-700 ring-saffron-300',
    low: 'bg-red-50 text-blood ring-blood/30',
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        className="fade-up flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex-none bg-gradient-to-br from-brand-700 to-brand-900 px-6 py-5 text-center">
          <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-1.5 text-white/70 transition hover:bg-white/10" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
          <span className="text-3xl">🪔</span>
          <h3 className="mt-1 text-xl font-black text-white">Star Match — Porutham</h3>
          <p className="mt-1 text-xs text-white/75">
            Traditional 10-porutham compatibility with {profile.name.replace('Dr. ', '').split(' ')[0]} ({profile.star})
          </p>
        </div>

        <div className="slim-scroll flex-1 overflow-y-auto px-6 py-5">
          <div className="flex items-end gap-3">
            <label className="block flex-1">
              <span className="mb-1 block text-xs font-bold text-inkmute">Your star (nakshatra)</span>
              <select
                value={myStar}
                onChange={(e) => { setMyStar(e.target.value); setResult(null) }}
                className="w-full rounded-sm border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100"
              >
                {STARS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <button
              onClick={run}
              className="rounded-sm bg-saffron-500 px-5 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
            >
              Check
            </button>
          </div>

          {result && (
            <div className="fade-up mt-5">
              <div className="flex items-center justify-between rounded-md border border-neutral-200 bg-panel px-4 py-3">
                <div>
                  <p className="text-3xl font-black text-brand-700">
                    {result.score}<span className="text-base text-inkmute">/10</span>
                  </p>
                  <p className="text-[11px] font-bold text-inkmute">poruthams matched</p>
                </div>
                <span className={`rounded-full px-3.5 py-1.5 text-xs font-black ring-1 ${toneClass[result.verdict.tone]}`}>
                  {result.verdict.label}
                </span>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {result.results.map((r) => (
                  <li key={r.name} className="flex items-center gap-2.5 rounded-sm border border-neutral-100 px-3 py-2">
                    <span className={`flex h-5 w-5 flex-none items-center justify-center rounded-full ${r.pass ? 'bg-kmgreen-50 text-kmgreen-600' : 'bg-red-50 text-blood'}`}>
                      {r.pass ? <CheckIcon className="w-3 h-3" /> : <XIcon className="w-3 h-3" />}
                    </span>
                    <span>
                      <span className="block text-xs font-black text-ink">{r.name}</span>
                      <span className="block text-[10px] text-inkmute">{r.meaning}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-md bg-saffron-50 px-3.5 py-2.5 text-[11px] leading-relaxed text-ink/60 ring-1 ring-saffron-200">
                Demo result for illustration only. In the full version, a detailed jathakam report
                prepared by our astrology partners can be shared with both families.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
