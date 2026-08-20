import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { profileCode } from '../data/profiles'
import { HeartIcon, VerifiedIcon } from './Icons'

// Compact vertical card (KM-style) used in carousels / similar-profiles rows.
export default function ProfileCard({ profile, compact = false }) {
  const { interestsSent, toggleInterest, showToast } = useApp()
  const navigate = useNavigate()
  const sent = interestsSent.includes(profile.id)

  return (
    <article className="group overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-saffron-300 hover:shadow-md">
      <Link to={`/profile/${profile.id}`} className="relative block aspect-[4/5] overflow-hidden bg-peachlight">
        <img
          src={profile.img}
          alt={profile.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {profile.verified && (
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-sm bg-saffron-500 px-1.5 py-0.5 text-[10px] font-black uppercase text-white shadow-sm">
            <VerifiedIcon className="w-3 h-3" />
            Verified
          </span>
        )}
      </Link>

      <div className="p-3">
        <Link to={`/profile/${profile.id}`}>
          <h3 className="truncate text-sm font-black text-ink group-hover:text-brand-700">
            {profile.name}
          </h3>
        </Link>
        <p className="mt-0.5 text-[11px] font-bold text-inkmute">{profileCode(profile.id)}</p>
        <p className="mt-1 truncate text-xs text-inkmute">
          {profile.age} yrs · {profile.height} · {profile.community}
        </p>
        <p className="truncate text-xs text-inkmute">
          {profile.profession}, {profile.city}
        </p>
        {!compact && (
          <div className="mt-3 flex gap-1.5">
            <button
              onClick={() => navigate(`/profile/${profile.id}`)}
              className="flex-1 rounded-sm border border-saffron-500 py-1.5 text-[11px] font-black uppercase text-saffron-600 transition hover:bg-saffron-50"
            >
              View
            </button>
            <button
              onClick={() => {
                toggleInterest(profile.id)
                showToast(sent ? 'Interest withdrawn' : `Interest sent to ${profile.name.split(' ')[0]}`)
              }}
              className={`flex flex-1 items-center justify-center gap-1 rounded-sm py-1.5 text-[11px] font-black uppercase transition ${
                sent
                  ? 'bg-kmgreen-50 text-kmgreen-700 ring-1 ring-kmgreen-500/40'
                  : 'bg-kmgreen-500 text-white hover:bg-kmgreen-600'
              }`}
            >
              <HeartIcon className="w-3 h-3" filled={sent} />
              {sent ? 'Sent' : 'Interest'}
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
