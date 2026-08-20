import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getProfile, matchScore, profileCode } from '../data/profiles'
import { ArrowRightIcon, VerifiedIcon, XIcon } from '../components/Icons'

const ROWS = [
  { label: 'Match score', get: (p) => `${matchScore(p.id)}%` },
  { label: 'Age', get: (p) => `${p.age} yrs` },
  { label: 'Height', get: (p) => p.height },
  { label: 'Religion', get: (p) => p.religion },
  { label: 'Community', get: (p) => p.community },
  { label: 'Star', get: (p) => p.star },
  { label: 'District', get: (p) => p.city },
  { label: 'Education', get: (p) => p.education },
  { label: 'Profession', get: (p) => p.profession },
  { label: 'Marital status', get: (p) => p.maritalStatus },
  { label: 'Diet', get: (p) => p.lifestyle.diet },
  { label: 'Family type', get: (p) => p.family.type },
]

export default function Compare() {
  const { shortlisted, toggleShortlist, showToast } = useApp()
  const profiles = shortlisted.map(getProfile).filter(Boolean)

  if (profiles.length < 2) {
    return (
      <div className="bg-panel">
        <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
          <span className="text-5xl">⚖️</span>
          <h1 className="mt-4 text-2xl font-black text-brand-700">Shortlist at least two profiles to compare</h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-inkmute">
            Add profiles to your shortlist while browsing, then compare them side by side to help
            your family decide.
          </p>
          <Link
            to="/browse"
            className="mt-6 inline-flex items-center gap-1.5 rounded-sm bg-saffron-500 px-7 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
          >
            Browse Profiles <ArrowRightIcon />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-panel">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-black text-brand-700 sm:text-3xl">Compare Shortlisted Profiles</h1>
        <p className="mt-1 text-sm text-inkmute">
          Side-by-side view of your {profiles.length} shortlisted {profiles.length === 1 ? 'profile' : 'profiles'} — handy for family discussions
        </p>

        <div className="slim-scroll mt-6 overflow-x-auto rounded-lg border border-neutral-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-36 border-b border-r border-neutral-200 bg-panel px-4 py-4 text-left text-xs font-black uppercase tracking-wide text-inkmute">
                  Profile
                </th>
                {profiles.map((p) => (
                  <th key={p.id} className="min-w-44 border-b border-neutral-200 px-4 py-4 text-center align-top">
                    <div className="relative inline-block">
                      <img src={p.img} alt={p.name} className="mx-auto h-20 w-20 rounded-full object-cover ring-2 ring-saffron-200" />
                      <button
                        onClick={() => {
                          toggleShortlist(p.id)
                          showToast(`${p.name.replace('Dr. ', '').split(' ')[0]} removed from comparison`)
                        }}
                        className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-800 text-white shadow transition hover:bg-blood"
                        aria-label={`Remove ${p.name}`}
                      >
                        <XIcon className="w-3 h-3" />
                      </button>
                    </div>
                    <Link to={`/profile/${p.id}`} className="mt-2 flex items-center justify-center gap-1 font-black text-brand-700 hover:text-saffron-600">
                      {p.name}
                      {p.verified && <VerifiedIcon className="w-3.5 h-3.5 text-saffron-500" />}
                    </Link>
                    <p className="text-[11px] font-bold text-inkmute">{profileCode(p.id)}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, ri) => (
                <tr key={row.label} className={ri % 2 ? 'bg-panel/60' : 'bg-white'}>
                  <td className="sticky left-0 z-10 border-r border-neutral-200 bg-inherit px-4 py-3 text-xs font-black text-inkmute">
                    {row.label}
                  </td>
                  {profiles.map((p) => (
                    <td key={p.id} className="px-4 py-3 text-center font-bold text-ink">
                      {row.label === 'Match score' ? (
                        <span className={`rounded-full px-2.5 py-1 text-xs font-black ${matchScore(p.id) >= 85 ? 'bg-kmgreen-50 text-kmgreen-700' : 'bg-saffron-50 text-saffron-700'}`}>
                          {row.get(p)}
                        </span>
                      ) : (
                        row.get(p)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="sticky left-0 z-10 border-r border-t border-neutral-200 bg-panel px-4 py-3" />
                {profiles.map((p) => (
                  <td key={p.id} className="border-t border-neutral-200 px-4 py-3 text-center">
                    <Link
                      to={`/profile/${p.id}`}
                      className="inline-block rounded-sm bg-saffron-500 px-5 py-2 text-[11px] font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
                    >
                      View Profile
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
