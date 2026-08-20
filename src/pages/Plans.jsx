import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowRightIcon, CheckIcon, CrownIcon, XIcon } from '../components/Icons'

const PLANS = [
  {
    key: 'gold',
    name: 'Gold',
    price: '₹999',
    period: '/ month',
    tagline: 'For a focused search',
    popular: false,
    features: [
      'Send unlimited interests',
      'Message your accepted matches',
      'View 25 contact numbers / month',
      'Standard customer support',
    ],
    missing: ['See who viewed your profile', 'Message anyone directly', 'Dedicated Relationship Manager'],
  },
  {
    key: 'diamond',
    name: 'Diamond',
    price: '₹1,999',
    period: '/ month',
    tagline: 'Our most popular plan',
    popular: true,
    features: [
      'Everything in Gold',
      'Message anyone directly',
      'See who viewed your profile',
      'View 75 contact numbers / month',
      'Profile highlighted in search results',
    ],
    missing: ['Dedicated Relationship Manager'],
  },
  {
    key: 'platinum',
    name: 'Platinum',
    price: '₹2,999',
    period: '/ month',
    tagline: 'Assisted matchmaking',
    popular: false,
    features: [
      'Everything in Diamond',
      'Dedicated Relationship Manager',
      'Handpicked weekly matches',
      'Family call coordination',
      'Priority verification & support',
    ],
    missing: [],
  },
]

export default function Plans() {
  const { isPremium, activatePremium, showToast } = useApp()
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  const activate = (plan) => {
    activatePremium()
    showToast(`${plan.name} activated (demo) — premium features unlocked!`)
    navigate('/dashboard')
  }

  if (isPremium) {
    return (
      <div className="bg-panel">
        <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rating/15 ring-2 ring-rating">
            <CrownIcon className="w-8 h-8 text-rating" />
          </span>
          <h1 className="mt-5 text-3xl font-black text-brand-700">You are a Premium member!</h1>
          <p className="mt-2 text-sm text-inkmute">
            All premium features are unlocked in this demo — messaging any profile, profile
            viewers, and priority placement.
          </p>
          <div className="mx-auto mt-6 max-w-sm space-y-2.5 rounded-lg border border-neutral-200 bg-white p-5 text-left shadow-sm">
            {['Message anyone directly', 'See who viewed your profile', 'Highlighted in search results'].map((f) => (
              <p key={f} className="flex items-center gap-2.5 text-sm font-bold text-ink/80">
                <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-kmgreen-50 text-kmgreen-600">
                  <CheckIcon className="w-3 h-3" />
                </span>
                {f}
              </p>
            ))}
          </div>
          <Link
            to="/messages"
            className="mt-7 inline-flex items-center gap-2 rounded-sm bg-saffron-500 px-8 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-saffron-600"
          >
            Go to Messages <ArrowRightIcon />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-panel">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-black uppercase tracking-widest text-saffron-600">Premium Membership</p>
          <h1 className="mt-2 text-3xl font-black text-brand-700 sm:text-4xl">Find your partner faster</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-inkmute">
            Premium members are <span className="font-black text-saffron-600">3x more likely</span> to
            connect within the first month. Cancel anytime.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.key}
              className={`relative flex flex-col rounded-lg border bg-white p-6 shadow-sm transition hover:shadow-md ${
                plan.popular ? 'border-saffron-500 ring-2 ring-saffron-200' : 'border-neutral-200'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-saffron-500 px-4 py-1 text-[10px] font-black uppercase tracking-wide text-white shadow">
                  Most Popular
                </span>
              )}
              <div className="flex items-center gap-2">
                <CrownIcon className={`w-5 h-5 ${plan.popular ? 'text-saffron-500' : 'text-rating'}`} />
                <h2 className="text-xl font-black text-ink">{plan.name}</h2>
              </div>
              <p className="mt-0.5 text-xs font-bold text-inkmute">{plan.tagline}</p>
              <p className="mt-4">
                <span className="text-3xl font-black text-brand-700">{plan.price}</span>
                <span className="text-sm font-bold text-inkmute"> {plan.period}</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink/80">
                    <span className="mt-0.5 flex h-4.5 w-4.5 flex-none items-center justify-center rounded-full bg-kmgreen-50 text-kmgreen-600">
                      <CheckIcon className="w-2.5 h-2.5" />
                    </span>
                    {f}
                  </li>
                ))}
                {plan.missing.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-inkmute/60 line-through">
                    <span className="mt-0.5 flex h-4.5 w-4.5 flex-none items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                      <XIcon className="w-2.5 h-2.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setSelected(plan)}
                className={`mt-6 w-full rounded-sm py-3 text-sm font-black uppercase tracking-wide shadow-sm transition ${
                  plan.popular
                    ? 'bg-saffron-500 text-white hover:bg-saffron-600'
                    : 'border border-saffron-500 text-saffron-600 hover:bg-saffron-50'
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-inkmute">
          Prices shown for demo purposes. GST extra. Plans auto-renew and can be cancelled anytime from settings.
        </p>
      </div>

      {/* Demo checkout modal */}
      {selected && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center" onClick={() => setSelected(null)}>
          <div className="fade-up w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-neutral-100 px-6 py-4">
              <h3 className="text-lg font-black text-brand-700">Demo checkout</h3>
              <p className="text-xs text-inkmute">No real payment — this is a clickable demo</p>
            </div>
            <div className="px-6 py-5">
              <div className="flex items-center justify-between rounded-md bg-panel px-4 py-3">
                <span className="text-sm font-black text-ink">{selected.name} plan</span>
                <span className="text-sm font-black text-brand-700">{selected.price} {selected.period}</span>
              </div>
              <button
                onClick={() => activate(selected)}
                className="mt-5 w-full rounded-sm bg-kmgreen-500 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-kmgreen-600"
              >
                Activate Demo Access
              </button>
              <button
                onClick={() => setSelected(null)}
                className="mt-3 w-full py-1 text-center text-xs font-bold text-inkmute hover:text-brand-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
