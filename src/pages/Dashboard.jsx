import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { DAILY_MATCHES, PROFILE_VIEWERS, getProfile, profileCode } from '../data/profiles'
import PremiumModal from '../components/PremiumModal'
import ProfileCard from '../components/ProfileCard'
import {
  HeartIcon, BookmarkIcon, VerifiedIcon, CheckIcon, XIcon, CrownIcon, ArrowRightIcon, EyeIcon, LockIcon,
} from '../components/Icons'

const TAB_KEYS = ['Daily Matches', 'Interests Received', 'Interests Sent', 'Shortlisted']

function MatchRow({ profile, children, subtitle }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm transition hover:border-saffron-300 hover:shadow-md">
      <Link to={`/profile/${profile.id}`} className="flex-none">
        <img src={profile.img} alt={profile.name} className="h-16 w-16 rounded-md object-cover sm:h-20 sm:w-20" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link to={`/profile/${profile.id}`} className="flex items-center gap-1.5">
          <h3 className="truncate text-[15px] font-black text-brand-700 hover:text-saffron-600 sm:text-base">
            {profile.name}, {profile.age}
          </h3>
          {profile.verified && <VerifiedIcon className="w-4 h-4 flex-none text-saffron-500" />}
        </Link>
        <p className="truncate text-[11px] font-bold text-inkmute">{profileCode(profile.id)}</p>
        <p className="truncate text-xs text-inkmute sm:text-sm">
          {profile.profession} · {profile.city} · {profile.community}
        </p>
        {subtitle && <p className="mt-0.5 text-[11px] font-black text-saffron-600">{subtitle}</p>}
      </div>
      <div className="flex flex-none flex-col gap-2 sm:flex-row">{children}</div>
    </div>
  )
}

function EmptyTab({ message, cta, to }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white px-6 py-16 text-center shadow-sm">
      <span className="text-4xl">🌼</span>
      <p className="mt-3 text-sm text-inkmute">{message}</p>
      <Link
        to={to}
        className="mt-5 inline-flex items-center gap-1.5 rounded-sm bg-saffron-500 px-6 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
      >
        {cta} <ArrowRightIcon />
      </Link>
    </div>
  )
}

export default function Dashboard() {
  const {
    userName, interestsSent, shortlisted, received, dailyDecisions, recentlyViewed, isPremium,
    toggleInterest, toggleShortlist, respondToInterest, decideDailyMatch, showToast,
  } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('Daily Matches')
  const [premiumOpen, setPremiumOpen] = useState(false)

  const name = userName || 'Anju'
  const pendingReceived = received.filter((r) => r.status === 'pending').length
  const counts = {
    'Daily Matches': DAILY_MATCHES.filter((id) => !dailyDecisions[id]).length,
    'Interests Received': pendingReceived,
    'Interests Sent': interestsSent.length,
    Shortlisted: shortlisted.length,
  }

  const pillBtn = 'flex items-center justify-center gap-1.5 rounded-sm px-4 py-2 text-[11px] font-black uppercase tracking-wide transition'

  return (
    <div className="bg-panel">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome + completeness */}
        <div className="rounded-lg bg-gradient-to-r from-brand-800 to-brand-700 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-rating">Namaskaram</p>
              <h1 className="mt-1 text-2xl font-black sm:text-3xl">Welcome back, {name}</h1>
              <p className="mt-1.5 text-sm text-white/80">
                You have {pendingReceived} new {pendingReceived === 1 ? 'interest' : 'interests'} waiting for you today.
              </p>
            </div>
            <div className="w-full max-w-[240px]">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold text-white/80">Profile completeness</span>
                <span className="text-2xl font-black text-rating">70%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/25">
                <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-rating to-saffron-300" />
              </div>
              <button
                onClick={() => showToast('Coming soon in the full version')}
                className="mt-2.5 text-xs font-black text-rating underline-offset-2 hover:underline"
              >
                Add jathakam details to reach 85% →
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="slim-scroll mt-7 flex gap-1 overflow-x-auto border-b border-neutral-200 pb-px">
          {TAB_KEYS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex items-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-bold transition ${
                tab === t
                  ? 'border-b-2 border-saffron-500 bg-saffron-50/60 text-brand-700'
                  : 'text-inkmute hover:text-saffron-600'
              }`}
            >
              {t}
              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-black ${
                  tab === t ? 'bg-saffron-500 text-white' : 'bg-neutral-200 text-inkmute'
                }`}
              >
                {counts[t]}
              </span>
            </button>
          ))}
        </div>

        <div className="fade-up mt-5 space-y-3" key={tab}>
          {/* ---- Daily matches ---- */}
          {tab === 'Daily Matches' &&
            (DAILY_MATCHES.every((id) => dailyDecisions[id]) ? (
              <EmptyTab message="You’ve reviewed all of today’s matches. New matches arrive every morning." cta="Browse more profiles" to="/browse" />
            ) : (
              DAILY_MATCHES.map((id) => {
                const p = getProfile(id)
                const decision = dailyDecisions[id]
                if (decision) return null
                return (
                  <MatchRow key={id} profile={p} subtitle="Matched on community & preferences">
                    <button
                      onClick={() => {
                        decideDailyMatch(id, 'accepted')
                        showToast(`You accepted ${p.name.replace('Dr. ', '').split(' ')[0]} — interest sent!`)
                      }}
                      className={`${pillBtn} bg-kmgreen-500 text-white shadow-sm hover:bg-kmgreen-600`}
                    >
                      <CheckIcon className="w-3.5 h-3.5" /> Accept
                    </button>
                    <button
                      onClick={() => decideDailyMatch(id, 'declined')}
                      className={`${pillBtn} border border-neutral-300 text-ink/60 hover:border-blood hover:text-blood`}
                    >
                      <XIcon className="w-3.5 h-3.5" /> Decline
                    </button>
                  </MatchRow>
                )
              })
            ))}

          {/* ---- Interests received ---- */}
          {tab === 'Interests Received' &&
            (received.length === 0 ? (
              <EmptyTab message="No interests yet — a complete profile attracts more." cta="Browse profiles" to="/browse" />
            ) : (
              received.map(({ id, status }) => {
                const p = getProfile(id)
                return (
                  <MatchRow
                    key={id}
                    profile={p}
                    subtitle={
                      status === 'accepted'
                        ? 'You accepted — you are now connected'
                        : status === 'declined'
                          ? 'You politely declined'
                          : `${p.name.replace('Dr. ', '').split(' ')[0]} expressed interest in you`
                    }
                  >
                    {status === 'pending' ? (
                      <>
                        <button
                          onClick={() => {
                            respondToInterest(id, 'accepted')
                            showToast(`You and ${p.name.replace('Dr. ', '').split(' ')[0]} are now connected!`)
                          }}
                          className={`${pillBtn} bg-kmgreen-500 text-white shadow-sm hover:bg-kmgreen-600`}
                        >
                          <CheckIcon className="w-3.5 h-3.5" /> Accept
                        </button>
                        <button
                          onClick={() => respondToInterest(id, 'declined')}
                          className={`${pillBtn} border border-neutral-300 text-ink/60 hover:border-blood hover:text-blood`}
                        >
                          <XIcon className="w-3.5 h-3.5" /> Decline
                        </button>
                      </>
                    ) : status === 'accepted' ? (
                      <button onClick={() => navigate(`/messages?with=${id}`)} className={`${pillBtn} bg-saffron-500 text-white shadow-sm hover:bg-saffron-600`}>
                        Message
                      </button>
                    ) : (
                      <span className={`${pillBtn} bg-neutral-100 text-inkmute`}>Declined</span>
                    )}
                  </MatchRow>
                )
              })
            ))}

          {/* ---- Interests sent ---- */}
          {tab === 'Interests Sent' &&
            (interestsSent.length === 0 ? (
              <EmptyTab message="You haven’t expressed interest in anyone yet." cta="Find someone special" to="/browse" />
            ) : (
              interestsSent.map((id) => {
                const p = getProfile(id)
                return (
                  <MatchRow key={id} profile={p} subtitle="Awaiting their response">
                    <button
                      onClick={() => {
                        toggleInterest(id)
                        showToast('Interest withdrawn')
                      }}
                      className={`${pillBtn} border border-neutral-300 text-ink/60 hover:border-blood hover:text-blood`}
                    >
                      <HeartIcon className="w-3.5 h-3.5" filled /> Withdraw
                    </button>
                  </MatchRow>
                )
              })
            ))}

          {/* ---- Shortlisted ---- */}
          {tab === 'Shortlisted' && shortlisted.length >= 2 && (
            <div className="flex justify-end">
              <Link
                to="/compare"
                className="flex items-center gap-1.5 rounded-sm border border-saffron-500 px-4 py-2 text-[11px] font-black uppercase tracking-wide text-saffron-600 transition hover:bg-saffron-50"
              >
                ⚖️ Compare all ({shortlisted.length})
              </Link>
            </div>
          )}
          {tab === 'Shortlisted' &&
            (shortlisted.length === 0 ? (
              <EmptyTab message="Your shortlist is empty — save profiles you’d like to revisit." cta="Browse profiles" to="/browse" />
            ) : (
              shortlisted.map((id) => {
                const p = getProfile(id)
                return (
                  <MatchRow key={id} profile={p} subtitle="Saved to your shortlist">
                    <Link to={`/profile/${id}`} className={`${pillBtn} bg-saffron-500 text-white shadow-sm hover:bg-saffron-600`}>
                      View Profile
                    </Link>
                    <button
                      onClick={() => {
                        toggleShortlist(id)
                        showToast('Removed from shortlist')
                      }}
                      className={`${pillBtn} border border-neutral-300 text-ink/60 hover:border-blood hover:text-blood`}
                    >
                      <BookmarkIcon className="w-3.5 h-3.5" filled /> Remove
                    </button>
                  </MatchRow>
                )
              })
            ))}
        </div>

        {/* Who viewed your profile */}
        <section className="mt-8">
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">
            <EyeIcon className="w-5 h-5 text-saffron-500" /> Who viewed your profile
            <span className="rounded-full bg-saffron-50 px-2 py-0.5 text-[10px] font-black uppercase text-saffron-600 ring-1 ring-saffron-200">
              {PROFILE_VIEWERS.length} this week
            </span>
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PROFILE_VIEWERS.map((id, i) => {
              const p = getProfile(id)
              const locked = i > 0 && !isPremium
              return (
                <div key={id} className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
                  <div className="relative aspect-square overflow-hidden bg-peachlight">
                    <img
                      src={p.img}
                      alt={locked ? 'Hidden viewer' : p.name}
                      className={`h-full w-full object-cover ${locked ? 'blur-md scale-110' : ''}`}
                    />
                    {locked && (
                      <button
                        onClick={() => navigate('/plans')}
                        className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-brand-900/30 text-white transition hover:bg-brand-900/40"
                      >
                        <LockIcon className="w-6 h-6" />
                        <span className="text-[10px] font-black uppercase tracking-wide">Unlock with Premium</span>
                      </button>
                    )}
                  </div>
                  <div className="p-2.5 text-center">
                    {locked ? (
                      <p className="text-xs font-black text-inkmute">Hidden member</p>
                    ) : (
                      <Link to={`/profile/${id}`} className="text-xs font-black text-brand-700 hover:text-saffron-600">
                        {p.name}, {p.age}
                      </Link>
                    )}
                    <p className="text-[10px] text-inkmute">{locked ? 'Viewed recently' : `Viewed today · ${p.city}`}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Recently viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-black text-ink">Recently viewed by you</h2>
            <div className="slim-scroll mt-4 flex gap-4 overflow-x-auto pb-2">
              {recentlyViewed.map((id) => (
                <div key={id} className="w-40 flex-none">
                  <ProfileCard profile={getProfile(id)} compact />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Single restrained premium teaser (hidden once premium) */}
        {!isPremium && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-saffron-200 bg-gradient-to-r from-saffron-50 to-white px-6 py-5">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-saffron-100 ring-1 ring-saffron-300">
              <CrownIcon className="w-5 h-5 text-saffron-600" />
            </span>
            <div>
              <p className="text-sm font-black text-ink">See who viewed your profile &amp; chat freely</p>
              <p className="text-xs font-bold text-inkmute">Premium plans start at ₹999/month</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/plans')}
            className="rounded-sm bg-saffron-500 px-6 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
          >
            Upgrade Now
          </button>
        </div>
        )}

        <PremiumModal open={premiumOpen} onClose={() => setPremiumOpen(false)} />
      </div>
    </div>
  )
}
