import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { matchScore, profileCode } from '../data/profiles'
import { BookmarkIcon, HeartIcon, VerifiedIcon } from './Icons'

// Horizontal search-result card, styled after KM's match list.
export default function ProfileRow({ profile }) {
  const { interestsSent, shortlisted, toggleInterest, toggleShortlist, showToast } = useApp()
  const sent = interestsSent.includes(profile.id)
  const saved = shortlisted.includes(profile.id)
  const firstName = profile.name.replace('Dr. ', '').split(' ')[0]

  const fact = (label, value) => (
    <div className="flex gap-1.5 text-xs">
      <span className="w-24 flex-none text-inkmute">{label}</span>
      <span className="font-bold text-ink">: {value}</span>
    </div>
  )

  return (
    <article className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition hover:border-saffron-300 hover:shadow-md">
      <div className="flex">
        <Link to={`/profile/${profile.id}`} className="relative block w-28 flex-none self-stretch overflow-hidden bg-peachlight sm:w-40">
          <img src={profile.img} alt={profile.name} loading="lazy" className="h-full w-full object-cover" />
        </Link>

        <div className="min-w-0 flex-1 p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Link to={`/profile/${profile.id}`} className="text-[15px] font-black text-brand-700 hover:text-saffron-600">
              {profile.name}
            </Link>
            {profile.verified && (
              <span className="flex items-center gap-1 rounded-sm bg-saffron-50 px-1.5 py-0.5 text-[10px] font-black uppercase text-saffron-600 ring-1 ring-saffron-200">
                <VerifiedIcon className="w-3 h-3" /> Verified
              </span>
            )}
            <span
              className={`ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-black ${
                matchScore(profile.id) >= 85
                  ? 'bg-kmgreen-50 text-kmgreen-700 ring-1 ring-kmgreen-500/30'
                  : 'bg-saffron-50 text-saffron-700 ring-1 ring-saffron-200'
              }`}
              title="Compatibility with your preferences"
            >
              {matchScore(profile.id)}% Match
            </span>
          </div>
          <p className="mt-0.5 text-[11px] font-bold text-inkmute">
            {profileCode(profile.id)} · {profile.lastActive}
          </p>

          <div className="mt-2.5 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {fact('Age / Height', `${profile.age} yrs, ${profile.height}`)}
            {fact('Religion', `${profile.religion}, ${profile.community}`)}
            {fact('Star', profile.star)}
            {fact('Location', `${profile.city}, Kerala`)}
            {fact('Education', profile.education)}
            {fact('Profession', profile.profession)}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                toggleInterest(profile.id)
                showToast(sent ? 'Interest withdrawn' : `Interest sent to ${firstName}`)
              }}
              className={`flex items-center gap-1.5 rounded-sm px-4 py-1.5 text-[11px] font-black uppercase tracking-wide transition ${
                sent
                  ? 'bg-kmgreen-50 text-kmgreen-700 ring-1 ring-kmgreen-500/40'
                  : 'bg-kmgreen-500 text-white shadow-sm hover:bg-kmgreen-600'
              }`}
            >
              <HeartIcon className="w-3.5 h-3.5" filled={sent} />
              {sent ? 'Interest Sent' : 'Send Interest'}
            </button>
            <button
              onClick={() => {
                toggleShortlist(profile.id)
                showToast(saved ? 'Removed from shortlist' : `${firstName} added to your shortlist`)
              }}
              className={`flex items-center gap-1.5 rounded-sm border px-4 py-1.5 text-[11px] font-black uppercase tracking-wide transition ${
                saved
                  ? 'border-rating bg-amber-50 text-brand-700'
                  : 'border-neutral-300 text-ink/70 hover:border-saffron-500 hover:text-saffron-600'
              }`}
            >
              <BookmarkIcon className="w-3.5 h-3.5" filled={saved} />
              {saved ? 'Shortlisted' : 'Shortlist'}
            </button>
            <Link
              to={`/profile/${profile.id}`}
              className="ml-auto text-[11px] font-black uppercase tracking-wide text-saffron-600 hover:text-saffron-700 hover:underline"
            >
              View Full Profile »
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
