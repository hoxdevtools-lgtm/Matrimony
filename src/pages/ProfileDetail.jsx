import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PROFILES, getProfile, matchScore, profileCode } from '../data/profiles'
import { useApp } from '../context/AppContext'
import ProfileCard from '../components/ProfileCard'
import PremiumModal from '../components/PremiumModal'
import PoruthamModal from '../components/PoruthamModal'
import ReportModal from '../components/ReportModal'
import {
  HeartIcon, BookmarkIcon, ChatIcon, VerifiedIcon, LockIcon, CrownIcon,
} from '../components/Icons'

const TABS = ['About', 'Family', 'Education & Career', 'Lifestyle', 'Partner Preferences', 'Horoscope']

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between gap-6 border-b border-neutral-100 py-2.5 last:border-0">
      <dt className="text-sm text-inkmute">{label}</dt>
      <dd className="text-right text-sm font-bold text-ink">{value}</dd>
    </div>
  )
}

export default function ProfileDetail() {
  const { id } = useParams()
  const profile = getProfile(id)
  const navigate = useNavigate()
  const { interestsSent, shortlisted, toggleInterest, toggleShortlist, showToast, trackView, isConnected, isPremium } = useApp()
  const [tab, setTab] = useState('About')
  const [activePhoto, setActivePhoto] = useState(0)
  const [premiumOpen, setPremiumOpen] = useState(false)
  const [poruthamOpen, setPoruthamOpen] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)

  useEffect(() => {
    if (profile) trackView(profile.id)
  }, [profile?.id, trackView])

  const similar = useMemo(() => {
    if (!profile) return []
    return PROFILES.filter(
      (p) =>
        p.id !== profile.id &&
        p.gender === profile.gender &&
        (p.community === profile.community || p.city === profile.city || p.religion === profile.religion)
    ).slice(0, 4)
  }, [profile])

  if (!profile) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-black text-brand-700">Profile not found</h1>
        <Link to="/browse" className="mt-4 inline-block text-sm font-black text-saffron-600 underline">
          Back to search
        </Link>
      </div>
    )
  }

  const sent = interestsSent.includes(profile.id)
  const saved = shortlisted.includes(profile.id)
  const firstName = profile.name.replace('Dr. ', '').split(' ')[0]
  const initials = profile.name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')

  // Photo 0 is real; 1 & 2 are privacy-locked placeholders (as on real matrimony sites)
  const photos = [
    { type: 'img', src: profile.img },
    { type: 'locked', label: 'Visible after your interest is accepted' },
    { type: 'locked', label: 'Visible to Premium members' },
  ]

  const tabContent = {
    About: (
      <div>
        <p className="text-[15px] leading-relaxed text-ink/80">{profile.about}</p>
        <dl className="mt-6 rounded-md bg-panel px-5 py-2">
          <DetailRow label="Age & Height" value={`${profile.age} yrs · ${profile.height}`} />
          <DetailRow label="Religion & Community" value={`${profile.religion} · ${profile.community}`} />
          <DetailRow label="Star" value={profile.star} />
          <DetailRow label="Mother tongue" value={profile.motherTongue} />
          <DetailRow label="Marital status" value={profile.maritalStatus} />
          <DetailRow label="Lives in" value={`${profile.city}, Kerala`} />
        </dl>
      </div>
    ),
    Family: (
      <dl>
        <DetailRow label="Father" value={profile.family.father} />
        <DetailRow label="Mother" value={profile.family.mother} />
        <DetailRow label="Siblings" value={profile.family.siblings} />
        <DetailRow label="Family type" value={profile.family.type} />
        <DetailRow label="Family values" value={profile.family.values} />
      </dl>
    ),
    'Education & Career': (
      <dl>
        <DetailRow label="Highest education" value={profile.education} />
        <DetailRow label="Education level" value={profile.educationLevel} />
        <DetailRow label="Profession" value={profile.profession} />
        <DetailRow label="Field" value={profile.professionField} />
        <DetailRow label="Works in" value={profile.city} />
      </dl>
    ),
    Lifestyle: (
      <div>
        <dl>
          <DetailRow label="Diet" value={profile.lifestyle.diet} />
          <DetailRow label="Drinking" value={profile.lifestyle.drink} />
          <DetailRow label="Smoking" value={profile.lifestyle.smoke} />
        </dl>
        <h4 className="mt-5 text-xs font-black uppercase tracking-wide text-saffron-600">Interests & hobbies</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {profile.lifestyle.hobbies.map((h) => (
            <span key={h} className="rounded-full bg-peachlight px-3.5 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-brand-100">
              {h}
            </span>
          ))}
        </div>
      </div>
    ),
    'Partner Preferences': (
      <div>
        <dl>
          <DetailRow label="Preferred age" value={profile.partner.ageRange} />
          <DetailRow label="Preferred height" value={profile.partner.heightRange} />
          <DetailRow label="Education" value={profile.partner.education} />
        </dl>
        <p className="mt-4 rounded-md border-l-4 border-saffron-500 bg-saffron-50 px-4 py-3 text-sm italic leading-relaxed text-ink/70">
          &ldquo;{profile.partner.notes}&rdquo;
        </p>
      </div>
    ),
    Horoscope: (
      <dl>
        <DetailRow label="Rashi" value={profile.horoscope.rashi} />
        <DetailRow label="Star (Nakshatra)" value={profile.horoscope.star} />
        <DetailRow label="Dosham" value={profile.horoscope.dosham} />
        <DetailRow label="Time of birth" value={profile.horoscope.birthTime} />
        <DetailRow label="Place of birth" value={profile.horoscope.birthPlace} />
        <DetailRow label="Jathakam" value={profile.horoscope.jathakam} />
      </dl>
    ),
  }

  return (
    <div className="bg-panel pb-24">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between text-xs text-inkmute">
          <span>
            <Link to="/browse" className="font-bold text-saffron-600 hover:underline">Search Matches</Link>
            <span className="mx-1.5">/</span>
            <span className="font-bold text-ink">{profile.name}</span>
          </span>
          <button
            onClick={() => setReportOpen(true)}
            className="font-bold text-inkmute transition hover:text-blood"
          >
            ⚑ Report / Block
          </button>
        </nav>

        <div className="mt-4 grid gap-6 lg:grid-cols-[380px_1fr]">
          {/* ---- Gallery ---- */}
          <div>
            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
              {photos[activePhoto].type === 'img' ? (
                <img src={photos[activePhoto].src} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-peach via-peachlight to-saffron-50 px-8 text-center">
                  <span className="text-5xl font-black text-brand-300">{initials}</span>
                  <LockIcon className="w-6 h-6 text-brand-400" />
                  <p className="text-xs font-bold text-brand-700/70">{photos[activePhoto].label}</p>
                </div>
              )}
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2.5">
              {photos.map((ph, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  className={`overflow-hidden rounded-md transition ${
                    activePhoto === i ? 'ring-2 ring-saffron-500 ring-offset-2' : 'opacity-80 hover:opacity-100'
                  }`}
                  aria-label={`Photo ${i + 1}`}
                >
                  {ph.type === 'img' ? (
                    <img src={ph.src} alt="" className="aspect-square w-full object-cover" />
                  ) : (
                    <div className="flex aspect-square w-full items-center justify-center bg-gradient-to-br from-peach to-saffron-50">
                      <LockIcon className="w-5 h-5 text-brand-400" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ---- Details card ---- */}
          <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-100 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-black text-brand-700 sm:text-3xl">
                    {profile.name}, {profile.age}
                  </h1>
                  {profile.verified && (
                    <span className="flex items-center gap-1 rounded-sm bg-saffron-50 px-2 py-0.5 text-[10px] font-black uppercase text-saffron-600 ring-1 ring-saffron-200">
                      <VerifiedIcon className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-black ${
                      matchScore(profile.id) >= 85
                        ? 'bg-kmgreen-50 text-kmgreen-700 ring-1 ring-kmgreen-500/30'
                        : 'bg-saffron-50 text-saffron-700 ring-1 ring-saffron-200'
                    }`}
                  >
                    {matchScore(profile.id)}% Match
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-inkmute">
                  {profileCode(profile.id)} · {profile.height} · {profile.profession} · {profile.city}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-inkmute">
                  <span className="h-1.5 w-1.5 rounded-full bg-kmgreen-500" />
                  {profile.lastActive}
                  {isConnected(profile.id) && (
                    <span className="ml-1 rounded-full bg-kmgreen-50 px-2 py-0.5 text-[10px] font-black uppercase text-kmgreen-700">
                      Connected
                    </span>
                  )}
                </p>
              </div>
              {profile.star !== '—' && (
                <button
                  onClick={() => setPoruthamOpen(true)}
                  className="flex items-center gap-1.5 rounded-sm border border-saffron-400 bg-saffron-50 px-3.5 py-2 text-xs font-black uppercase tracking-wide text-saffron-700 transition hover:bg-saffron-100"
                >
                  🪔 Check Porutham
                </button>
              )}
            </div>

            {/* Tabs */}
            <div className="slim-scroll mt-4 flex gap-1 overflow-x-auto border-b border-neutral-200 pb-px">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`whitespace-nowrap px-4 py-2.5 text-sm font-bold transition ${
                    tab === t
                      ? 'border-b-2 border-saffron-500 bg-saffron-50/60 text-brand-700'
                      : 'text-inkmute hover:text-saffron-600'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="fade-up min-h-[16rem] py-5" key={tab}>
              {tabContent[tab]}
            </div>
          </div>
        </div>

        {/* ---- Similar profiles ---- */}
        {similar.length > 0 && (
          <section className="mt-12">
            <h2 className="text-center text-2xl font-black text-ink">
              Similar <span className="text-saffron-600">Profiles</span>
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {similar.map((p) => (
                <ProfileCard key={p.id} profile={p} compact />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ---- Sticky action bar ---- */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-2.5 px-4 py-3 sm:gap-3 sm:px-6 lg:px-8">
          <img src={profile.img} alt="" className="hidden h-11 w-11 rounded-full object-cover ring-2 ring-saffron-300 sm:block" />
          <p className="hidden flex-1 text-sm font-bold text-ink/70 md:block">
            Interested in {firstName}&rsquo;s profile?
          </p>
          <button
            onClick={() => {
              toggleInterest(profile.id)
              showToast(sent ? 'Interest withdrawn' : `Interest sent to ${firstName}`)
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-sm py-3 text-sm font-black uppercase tracking-wide transition md:max-w-[230px] ${
              sent
                ? 'bg-kmgreen-50 text-kmgreen-700 ring-1 ring-kmgreen-500/40'
                : 'bg-kmgreen-500 text-white shadow-md hover:bg-kmgreen-600'
            }`}
          >
            <HeartIcon className="w-4 h-4" filled={sent} />
            {sent ? 'Interest Sent' : 'Send Interest'}
          </button>
          <button
            onClick={() => {
              toggleShortlist(profile.id)
              showToast(saved ? 'Removed from shortlist' : `${firstName} added to your shortlist`)
            }}
            className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3 text-sm font-black uppercase tracking-wide transition sm:px-6 ${
              saved
                ? 'border-rating bg-amber-50 text-brand-700'
                : 'border-neutral-300 text-ink/70 hover:border-saffron-500 hover:text-saffron-600'
            }`}
          >
            <BookmarkIcon className="w-4 h-4" filled={saved} />
            <span className="hidden sm:inline">{saved ? 'Shortlisted' : 'Shortlist'}</span>
          </button>
          <button
            onClick={() =>
              isConnected(profile.id) || isPremium
                ? navigate(`/messages?with=${profile.id}`)
                : setPremiumOpen(true)
            }
            className="relative flex items-center justify-center gap-2 rounded-sm border border-saffron-400 bg-saffron-50 px-4 py-3 text-sm font-black uppercase tracking-wide text-saffron-700 transition hover:bg-saffron-100 sm:px-6"
          >
            <ChatIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Chat</span>
            {!isConnected(profile.id) && !isPremium && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rating text-white shadow">
                <CrownIcon className="w-3 h-3" />
              </span>
            )}
          </button>
        </div>
      </div>

      <PremiumModal open={premiumOpen} onClose={() => setPremiumOpen(false)} />
      <PoruthamModal open={poruthamOpen} onClose={() => setPoruthamOpen(false)} profile={profile} />
      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} profile={profile} />
    </div>
  )
}
