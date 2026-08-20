import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { SUCCESS_STORIES, TRUST_STATS, FAQS, uniqueValues } from '../data/profiles'
import { ArrowRightIcon, CheckIcon, ChevronDownIcon, SparkleIcon, VerifiedIcon } from '../components/Icons'

const AGES = Array.from({ length: 17 }, (_, i) => 22 + i) // 22–38

export default function Landing() {
  const navigate = useNavigate()
  const { showToast, t, lang } = useApp()

  // Hero registration card
  const [profileFor, setProfileFor] = useState('Myself')
  const [regName, setRegName] = useState('')
  const [mobile, setMobile] = useState('')

  // Quick search strip
  const [looking, setLooking] = useState('bride')
  const [minAge, setMinAge] = useState(24)
  const [maxAge, setMaxAge] = useState(32)
  const [community, setCommunity] = useState('')

  const soon = () => showToast('Coming soon in the full version')

  const onRegister = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (profileFor) params.set('for', profileFor)
    if (regName) params.set('name', regName)
    navigate(`/register?${params.toString()}`)
  }

  const onSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams({ looking, min: minAge, max: maxAge })
    if (community) params.set('community', community)
    navigate(`/browse?${params.toString()}`)
  }

  const inputClass =
    'w-full rounded-sm border border-neutral-300 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100'

  return (
    <div>
      {/* ---- Hero with registration card ---- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-saffron-700">
        {/* soft light blooms */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-saffron-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-rating/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-20 lg:px-8">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-black uppercase tracking-widest text-rating ring-1 ring-white/20">
              <SparkleIcon className="w-3.5 h-3.5" /> {t('No. 1 choice of Malayalee families', 'മലയാളി കുടുംബങ്ങളുടെ ഒന്നാം തിരഞ്ഞെടുപ്പ്')}
            </p>
            <h1 className="mt-5 text-3xl font-black leading-tight text-white sm:text-5xl">
              {lang === 'ml' ? (
                <>മലയാളികൾക്കായുള്ള ഏറ്റവും <span className="text-rating">വിശ്വസ്തമായ</span> വിവാഹ സേവനം!</>
              ) : (
                <>The most trusted matrimony service for <span className="text-rating">Malayalees!</span></>
              )}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:mx-0">
              {t(
                'Lakhs of verified Malayali brides and grooms from every district of Kerala and across the world. Your family’s search, made safe and simple.',
                'കേരളത്തിലെ എല്ലാ ജില്ലകളിൽ നിന്നും ലോകമെമ്പാടും നിന്നുമുള്ള ലക്ഷക്കണക്കിന് പരിശോധിച്ച പ്രൊഫൈലുകൾ. നിങ്ങളുടെ കുടുംബത്തിന്റെ അന്വേഷണം, സുരക്ഷിതവും ലളിതവുമായി.'
              )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
              {['100% mobile-verified profiles', 'Jathakam & star matching', 'Trusted by parents'].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-xs font-bold text-white/90">
                  <CheckIcon className="w-3.5 h-3.5 text-kmgreen-100" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Register-free card */}
          <form onSubmit={onRegister} className="rounded-lg bg-white p-5 shadow-2xl sm:p-6">
            <h2 className="text-center text-lg font-black text-brand-700">{t('Create a Matrimony Profile', 'മാട്രിമോണി പ്രൊഫൈൽ സൃഷ്ടിക്കുക')}</h2>
            <p className="mt-0.5 text-center text-xs font-bold text-inkmute">{t('Find your perfect match — register free', 'അനുയോജ്യ പങ്കാളിയെ കണ്ടെത്തൂ — സൗജന്യമായി')}</p>

            <label className="mt-5 block">
              <span className="mb-1 block text-xs font-bold text-inkmute">Profile created for</span>
              <select value={profileFor} onChange={(e) => setProfileFor(e.target.value)} className={inputClass}>
                {['Myself', 'Daughter', 'Son', 'Sister', 'Brother', 'Relative', 'Friend'].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>

            <label className="mt-3.5 block">
              <span className="mb-1 block text-xs font-bold text-inkmute">Name of the {profileFor === 'Myself' ? 'member' : profileFor.toLowerCase()}</span>
              <input
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Enter full name"
                className={inputClass}
              />
            </label>

            <label className="mt-3.5 block">
              <span className="mb-1 block text-xs font-bold text-inkmute">Mobile number</span>
              <div className="flex gap-2">
                <select className={`${inputClass} w-24 flex-none`} defaultValue="+91">
                  {['+91', '+971', '+974', '+966', '+44', '+1', '+65'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter mobile number"
                  inputMode="numeric"
                  className={inputClass}
                />
              </div>
              <span className="mt-1 block text-[10px] text-inkmute">OTP will be sent to this number (demo — no SMS is sent)</span>
            </label>

            <button
              type="submit"
              className="mt-5 w-full rounded-sm bg-kmgreen-500 py-3 text-sm font-black uppercase tracking-wider text-white shadow-md transition hover:bg-kmgreen-600"
            >
              {t('Register Free', 'സൗജന്യമായി രജിസ്റ്റർ ചെയ്യുക')}
            </button>
            <p className="mt-2.5 text-center text-[10px] leading-relaxed text-inkmute">
              *By clicking Register Free, you agree to our{' '}
              <button type="button" onClick={soon} className="font-bold text-saffron-600 hover:underline">T&amp;C</button> and{' '}
              <button type="button" onClick={soon} className="font-bold text-saffron-600 hover:underline">Privacy Policy</button>
            </p>
          </form>
        </div>
      </section>

      {/* ---- Trust stats band ---- */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-neutral-200 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {TRUST_STATS.map((s) => (
            <div key={s.label} className="py-6 text-center">
              <p className="text-3xl font-black text-brand-700">{s.value}</p>
              <p className="mt-1 text-xs font-bold text-inkmute">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Happy marriages strip ---- */}
      <section className="bg-peachlight">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 py-5 text-center sm:px-6">
          <span className="text-2xl">🏆</span>
          <p className="text-sm font-black text-brand-700 sm:text-base">
            Lakhs of Happy Marriages!
            <span className="ml-2 font-bold text-inkmute">
              Rated Kerala&rsquo;s most trusted matchmaking service for families
            </span>
          </p>
        </div>
      </section>

      {/* ---- Quick search strip ---- */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-xl font-black text-ink sm:text-2xl">
            {lang === 'ml' ? (
              <>മലയാളി <span className="text-saffron-600">വധൂവരന്മാരെ</span> തിരയുക</>
            ) : (
              <>Search Malayalee <span className="text-saffron-600">brides &amp; grooms</span></>
            )}
          </h2>
          <form
            onSubmit={onSearch}
            className="mx-auto mt-6 grid max-w-4xl gap-3 rounded-lg border border-neutral-200 bg-panel p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end"
          >
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-inkmute">I&rsquo;m looking for a</span>
              <select value={looking} onChange={(e) => setLooking(e.target.value)} className={inputClass}>
                <option value="bride">Bride</option>
                <option value="groom">Groom</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-inkmute">Age from</span>
                <select value={minAge} onChange={(e) => setMinAge(Number(e.target.value))} className={inputClass}>
                  {AGES.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-inkmute">to</span>
                <select value={maxAge} onChange={(e) => setMaxAge(Number(e.target.value))} className={inputClass}>
                  {AGES.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </label>
            </div>
            <label className="block sm:col-span-2 lg:col-span-2">
              <span className="mb-1 block text-xs font-bold text-inkmute">Community / caste</span>
              <select value={community} onChange={(e) => setCommunity(e.target.value)} className={inputClass}>
                <option value="">Any community</option>
                {uniqueValues('community').map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <button
              type="submit"
              className="flex h-[42px] items-center justify-center gap-2 rounded-sm bg-saffron-500 px-7 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600 sm:col-span-2 lg:col-span-1"
            >
              Search <ArrowRightIcon />
            </button>
          </form>
        </div>
      </section>

      {/* ---- Assisted service ---- */}
      <section className="bg-panel py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-saffron-600">Assisted Service</p>
            <h2 className="mt-2 text-2xl font-black text-ink sm:text-3xl">
              Find your match <span className="text-brand-700">10x faster</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-inkmute">
              A personalised matchmaking service through an expert Relationship Manager who
              searches, shortlists, and speaks to families on your behalf.
            </p>
            <ul className="mt-5 space-y-2.5">
              {['Guaranteed matches, handpicked for your family', 'Better responses through personal follow-ups', 'Save months of time and effort'].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm font-bold text-ink/80">
                  <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-kmgreen-50 text-kmgreen-600">
                    <CheckIcon className="w-3 h-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={soon}
              className="mt-6 rounded-sm bg-saffron-500 px-7 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
            >
              Know More
            </button>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <img src="https://randomuser.me/api/portraits/women/47.jpg" alt="" className="h-16 w-16 rounded-full object-cover ring-2 ring-saffron-200" />
              <div>
                <p className="text-sm font-black text-ink">Your Relationship Manager</p>
                <p className="text-xs text-inkmute">Dedicated expert · Malayalam &amp; English</p>
              </div>
              <span className="ml-auto rounded-full bg-kmgreen-50 px-2.5 py-1 text-[10px] font-black uppercase text-kmgreen-700">Online</span>
            </div>
            <div className="mt-4 space-y-2.5 rounded-md bg-panel p-4 text-xs leading-relaxed text-ink/80">
              <p className="rounded-md rounded-tl-none bg-white p-3 shadow-sm">
                &ldquo;Namaskaram! I&rsquo;ve shortlisted 5 Nair profiles from Ernakulam matching your
                daughter&rsquo;s preferences. Shall I arrange a call with two families this weekend?&rdquo;
              </p>
              <p className="text-right text-[10px] font-bold text-inkmute">A glimpse of the assisted experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Elite band ---- */}
      <section className="bg-gradient-to-r from-brand-900 to-brand-700 py-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-black uppercase tracking-widest text-rating">Elite Kalyanam</p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Premium matchmaking for distinguished families
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              A discreet, fully confidential service with experienced Relationship Managers for
              doctors, entrepreneurs, NRIs, and senior professionals.
            </p>
          </div>
          <button
            onClick={soon}
            className="rounded-sm border-2 border-rating px-7 py-2.5 text-sm font-black uppercase tracking-wide text-rating transition hover:bg-rating hover:text-brand-900"
          >
            Know More
          </button>
        </div>
      </section>

      {/* ---- App download strip ---- */}
      <section className="border-b border-neutral-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="text-xl font-black text-ink sm:text-2xl">
              To speed up your partner search, <span className="text-saffron-600">download our app</span>
            </h2>
            <p className="mt-1.5 flex items-center gap-2 text-xs font-bold text-inkmute">
              <span className="text-rating">★★★★★</span> 4.2 rating · 1M+ downloads · Official &amp; trusted
            </p>
          </div>
          <div className="flex gap-3">
            <button onClick={soon} className="rounded-md bg-ink px-5 py-2.5 text-left text-white transition hover:bg-black">
              <span className="block text-[9px] uppercase tracking-wide text-white/70">Get it on</span>
              <span className="block text-sm font-black">Google Play</span>
            </button>
            <button onClick={soon} className="rounded-md bg-ink px-5 py-2.5 text-left text-white transition hover:bg-black">
              <span className="block text-[9px] uppercase tracking-wide text-white/70">Download on the</span>
              <span className="block text-sm font-black">App Store</span>
            </button>
          </div>
        </div>
      </section>

      {/* ---- Success stories ---- */}
      <section className="bg-peachlight py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-black text-ink sm:text-3xl">
            {t('Millions have found their life partner here!', 'ലക്ഷക്കണക്കിന് പേർ ഇവിടെ ജീവിതപങ്കാളിയെ കണ്ടെത്തി!')}
          </h2>
          <p className="mt-1.5 text-center text-sm font-bold text-inkmute">Real couples, real stories from across Kerala</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SUCCESS_STORIES.map((s) => (
              <figure key={s.id} className="rounded-lg border border-neutral-200 bg-white p-6 text-center shadow-sm transition hover:shadow-md">
                <div className="flex justify-center -space-x-3">
                  <img src={s.img1} alt="" className="h-16 w-16 rounded-full border-[3px] border-white object-cover shadow" />
                  <img src={s.img2} alt="" className="h-16 w-16 rounded-full border-[3px] border-white object-cover shadow" />
                </div>
                <figcaption className="mt-4">
                  <p className="text-lg font-black text-brand-700">{s.names}</p>
                  <p className="mt-0.5 text-[11px] font-bold text-saffron-600">{s.married}</p>
                </figcaption>
                <blockquote className="mt-3 text-xs italic leading-relaxed text-inkmute">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <button onClick={soon} className="mt-3 text-[11px] font-black uppercase tracking-wide text-saffron-600 hover:underline">
                  Read more
                </button>
              </figure>
            ))}
          </div>
          <div className="mt-7 text-center">
            <button
              onClick={soon}
              className="rounded-sm border border-saffron-500 px-8 py-2.5 text-sm font-black uppercase tracking-wide text-saffron-600 transition hover:bg-saffron-50"
            >
              View All Stories
            </button>
          </div>
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <FaqSection />
    </div>
  )
}

function FaqSection() {
  const { t } = useApp()
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-black text-ink sm:text-3xl">{t('Frequently Asked Questions', 'പതിവ് ചോദ്യങ്ങൾ')}</h2>
        <div className="mt-7 divide-y divide-neutral-200 rounded-lg border border-neutral-200">
          {FAQS.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-black text-ink transition hover:text-saffron-600"
              >
                {f.q}
                <ChevronDownIcon className={`w-4 h-4 flex-none text-saffron-500 transition-transform ${openIdx === i ? 'rotate-180' : ''}`} />
              </button>
              {openIdx === i && (
                <p className="fade-up px-5 pb-5 text-sm leading-relaxed text-inkmute">{f.a}</p>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-inkmute">
          Looking for something else? <VerifiedIcon className="mr-0.5 inline w-3.5 h-3.5 text-saffron-500" />
          Our support team responds within 24 hours.
        </p>
      </div>
    </section>
  )
}
