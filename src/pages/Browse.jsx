import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PROFILES, profileCode, uniqueValues } from '../data/profiles'
import ProfileRow from '../components/ProfileRow'
import { useApp } from '../context/AppContext'
import { FilterIcon, XIcon } from '../components/Icons'

const AGES = Array.from({ length: 21 }, (_, i) => 21 + i) // 21–41

const DEFAULT_FILTERS = {
  looking: 'any',
  min: 21,
  max: 40,
  religion: '',
  community: '',
  star: '',
  city: '',
  educationLevel: '',
  professionField: '',
  maritalStatus: '',
}

// Hoisted so form controls are not remounted on every render
function FilterField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-inkmute">{label}</span>
      {children}
    </label>
  )
}

function filtersFromParams(params) {
  return {
    ...DEFAULT_FILTERS,
    looking: params.get('looking') || 'any',
    min: Number(params.get('min')) || DEFAULT_FILTERS.min,
    max: Number(params.get('max')) || DEFAULT_FILTERS.max,
    community: params.get('community') || '',
  }
}

export default function Browse() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { showToast } = useApp()
  const [filters, setFilters] = useState(() => filtersFromParams(searchParams))
  const [sort, setSort] = useState('relevance')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [idQuery, setIdQuery] = useState('')

  const searchById = (e) => {
    e.preventDefault()
    const q = idQuery.trim().toUpperCase()
    if (!q) return
    const match = PROFILES.find((p) => profileCode(p.id) === q || String(p.id) === q)
    if (match) {
      navigate(`/profile/${match.id}`)
    } else {
      showToast(`No profile found with ID "${q}"`)
    }
  }

  const results = useMemo(() => {
    let list = PROFILES.filter((p) => {
      if (filters.looking !== 'any' && p.gender !== filters.looking) return false
      if (p.age < filters.min || p.age > filters.max) return false
      if (filters.religion && p.religion !== filters.religion) return false
      if (filters.community && p.community !== filters.community) return false
      if (filters.star && p.star !== filters.star) return false
      if (filters.city && p.city !== filters.city) return false
      if (filters.educationLevel && p.educationLevel !== filters.educationLevel) return false
      if (filters.professionField && p.professionField !== filters.professionField) return false
      if (filters.maritalStatus && p.maritalStatus !== filters.maritalStatus) return false
      return true
    })
    if (sort === 'age-asc') list = [...list].sort((a, b) => a.age - b.age)
    if (sort === 'age-desc') list = [...list].sort((a, b) => b.age - a.age)
    if (sort === 'newest') list = [...list].sort((a, b) => b.joined - a.joined)
    return list
  }, [filters, sort])

  const set = (key, value) => setFilters((f) => ({ ...f, [key]: value }))
  const clearAll = () => setFilters(DEFAULT_FILTERS)

  const activeCount = [
    filters.looking !== 'any',
    filters.min !== DEFAULT_FILTERS.min || filters.max !== DEFAULT_FILTERS.max,
    filters.religion,
    filters.community,
    filters.star,
    filters.city,
    filters.educationLevel,
    filters.professionField,
    filters.maritalStatus,
  ].filter(Boolean).length

  const selectClass =
    'w-full rounded-sm border border-neutral-300 bg-white px-2.5 py-2 text-sm text-ink outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100'

  const dropdown = (label, key, options) => (
    <FilterField label={label}>
      <select value={filters[key]} onChange={(e) => set(key, e.target.value)} className={selectClass}>
        <option value="">Any</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </FilterField>
  )

  const filterPanel = (
    <div className="space-y-4">
      <FilterField label="Looking for">
        <div className="grid grid-cols-3 gap-1 rounded-sm bg-peachlight p-1">
          {[
            { v: 'any', l: 'All' },
            { v: 'bride', l: 'Brides' },
            { v: 'groom', l: 'Grooms' },
          ].map((o) => (
            <button
              key={o.v}
              onClick={() => set('looking', o.v)}
              className={`rounded-sm py-1.5 text-xs font-black uppercase transition ${
                filters.looking === o.v ? 'bg-saffron-500 text-white shadow-sm' : 'text-brand-700/70 hover:text-brand-700'
              }`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </FilterField>

      <FilterField label="Age range">
        <div className="grid grid-cols-2 gap-2">
          <select value={filters.min} onChange={(e) => set('min', Number(e.target.value))} className={selectClass}>
            {AGES.map((a) => <option key={a} value={a}>{a} yrs</option>)}
          </select>
          <select value={filters.max} onChange={(e) => set('max', Number(e.target.value))} className={selectClass}>
            {AGES.map((a) => <option key={a} value={a}>{a} yrs</option>)}
          </select>
        </div>
      </FilterField>

      {dropdown('Religion', 'religion', uniqueValues('religion'))}
      {dropdown('Community / Caste', 'community', uniqueValues('community'))}
      {dropdown('Star (Nakshatra)', 'star', uniqueValues('star'))}
      {dropdown('District', 'city', uniqueValues('city'))}
      {dropdown('Education', 'educationLevel', uniqueValues('educationLevel'))}
      {dropdown('Profession', 'professionField', uniqueValues('professionField'))}
      {dropdown('Marital status', 'maritalStatus', uniqueValues('maritalStatus'))}

      <button
        onClick={clearAll}
        className="w-full rounded-sm border border-saffron-500 py-2 text-xs font-black uppercase text-saffron-600 transition hover:bg-saffron-50"
      >
        Clear all filters
      </button>
    </div>
  )

  return (
    <div className="bg-panel">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-brand-700 sm:text-3xl">Search Matches</h1>
            <p className="mt-1 text-sm text-inkmute">
              <span className="font-black text-saffron-600">{results.length}</span>{' '}
              {results.length === 1 ? 'profile matches' : 'profiles match'} your preferences
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <form onSubmit={searchById} className="flex">
              <input
                value={idQuery}
                onChange={(e) => setIdQuery(e.target.value)}
                placeholder="Profile ID e.g. KK107330"
                className="w-44 rounded-l-sm border border-r-0 border-neutral-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-saffron-500"
              />
              <button
                type="submit"
                className="rounded-r-sm bg-brand-700 px-3.5 text-xs font-black uppercase text-white transition hover:bg-brand-800"
              >
                Go
              </button>
            </form>
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-2 rounded-sm border border-neutral-300 bg-white px-4 py-2 text-sm font-black text-brand-700 lg:hidden"
            >
              <FilterIcon className="w-4 h-4" />
              Filters
              {activeCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-saffron-500 text-[10px] font-black text-white">
                  {activeCount}
                </span>
              )}
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-sm border border-neutral-300 bg-white px-4 py-2 text-sm font-bold text-ink outline-none focus:border-saffron-500"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="newest">Sort: Newest first</option>
              <option value="age-asc">Sort: Age — low to high</option>
              <option value="age-desc">Sort: Age — high to low</option>
            </select>
          </div>
        </div>

        <div className="mt-6 lg:grid lg:grid-cols-[270px_1fr] lg:gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="slim-scroll sticky top-32 max-h-[calc(100vh-9.5rem)] overflow-y-auto rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 border-b border-neutral-100 pb-3 text-sm font-black uppercase tracking-wide text-brand-700">
                <FilterIcon className="w-4 h-4 text-saffron-500" /> Refine your search
              </h2>
              {filterPanel}
            </div>
          </aside>

          {/* Results */}
          <div>
            {results.length === 0 ? (
              <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white px-6 py-20 text-center shadow-sm">
                <span className="text-5xl">🔍</span>
                <h3 className="mt-4 text-xl font-black text-ink">No matches found</h3>
                <p className="mt-2 max-w-sm text-sm text-inkmute">
                  Your preferences are quite specific — try widening the age range or removing a
                  filter or two.
                </p>
                <button
                  onClick={clearAll}
                  className="mt-6 rounded-sm bg-saffron-500 px-7 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {results.map((p) => (
                  <ProfileRow key={p.id} profile={p} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile filter drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
            <div className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
                <h2 className="text-lg font-black text-brand-700">Filters</h2>
                <button onClick={() => setDrawerOpen(false)} className="rounded-full p-1.5 text-brand-700 hover:bg-peachlight" aria-label="Close filters">
                  <XIcon />
                </button>
              </div>
              <div className="slim-scroll flex-1 overflow-y-auto px-5 py-4">{filterPanel}</div>
              <div className="border-t border-neutral-200 p-4">
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-full rounded-sm bg-kmgreen-500 py-3 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-kmgreen-600"
                >
                  Show {results.length} {results.length === 1 ? 'match' : 'matches'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
