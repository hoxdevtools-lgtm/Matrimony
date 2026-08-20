import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STARS } from '../data/profiles'
import { CheckIcon, XIcon } from '../components/Icons'

const STEPS = ['Basic Details', 'Religious Details', 'Professional Details', 'Photos']

const DISTRICTS = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam', 'Idukki',
  'Ernakulam / Kochi', 'Thrissur', 'Palakkad', 'Malappuram', 'Kozhikode', 'Wayanad',
  'Kannur', 'Kasaragod', 'Outside Kerala / NRI',
]

const REQUIRED = {
  0: ['profileFor', 'name', 'gender', 'age', 'city'],
  1: ['religion', 'community'],
  2: ['educationLevel', 'profession'],
  3: [],
}

// Hoisted so inputs keep focus across re-renders
function Field({ label, k, errors, required = false, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-inkmute">
        {label} {required && <span className="text-blood">*</span>}
      </span>
      {children}
      {errors.includes(k) && (
        <span className="mt-1 block text-xs font-bold text-blood">This field is required</span>
      )}
    </label>
  )
}

export default function Register() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setUserName, showToast } = useApp()
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState([])
  const [photos, setPhotos] = useState([])
  const [form, setForm] = useState({
    profileFor: searchParams.get('for') || '',
    name: searchParams.get('name') || '',
    gender: '',
    age: '',
    height: '',
    maritalStatus: 'Never Married',
    city: '',
    religion: '',
    community: '',
    star: '',
    motherTongue: 'Malayalam',
    educationLevel: '',
    degree: '',
    profession: '',
    income: '',
  })

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => e.filter((x) => x !== key))
  }

  const validate = () => {
    const missing = REQUIRED[step].filter((k) => !form[k])
    setErrors(missing)
    return missing.length === 0
  }

  const next = () => {
    if (!validate()) {
      showToast('Please fill in the highlighted fields')
      return
    }
    if (step < 3) setStep(step + 1)
  }

  const finish = () => {
    setUserName(form.name.split(' ')[0])
    showToast(`Welcome to KeralaKalyanam, ${form.name.split(' ')[0]}!`)
    navigate('/dashboard')
  }

  const fieldClass = (key) =>
    `w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:ring-2 ${
      errors.includes(key)
        ? 'border-blood focus:border-blood focus:ring-red-100'
        : 'border-neutral-300 focus:border-saffron-500 focus:ring-saffron-100'
    }`

  const addPhoto = () => {
    if (photos.length >= 4) return
    setPhotos((p) => [...p, ['from-brand-300 to-saffron-200', 'from-saffron-300 to-peach', 'from-brand-400 to-brand-200', 'from-saffron-200 to-rating/40'][p.length]])
    showToast('Photo added (demo upload)')
  }

  const steps = [
    // Step 0 — Basic details
    <div className="grid gap-5 sm:grid-cols-2" key="s0">
      <Field errors={errors} label="This profile is for" k="profileFor" required>
        <select value={form.profileFor} onChange={(e) => set('profileFor', e.target.value)} className={fieldClass('profileFor')}>
          <option value="">Select…</option>
          {['Myself', 'Daughter', 'Son', 'Sister', 'Brother', 'Relative', 'Friend'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </Field>
      <Field errors={errors} label="Full name" k="name" required>
        <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Anju Krishnan" className={fieldClass('name')} />
      </Field>
      <Field errors={errors} label="Gender" k="gender" required>
        <div className="grid grid-cols-2 gap-2">
          {['Female', 'Male'].map((g) => (
            <button
              type="button"
              key={g}
              onClick={() => set('gender', g)}
              className={`rounded-sm border py-2.5 text-sm font-black uppercase transition ${
                form.gender === g
                  ? 'border-saffron-500 bg-saffron-50 text-brand-700'
                  : errors.includes('gender')
                    ? 'border-blood text-ink/60'
                    : 'border-neutral-300 text-ink/60 hover:border-saffron-400'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
        {errors.includes('gender') && <span className="mt-1 block text-xs font-bold text-blood">Please choose one</span>}
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field errors={errors} label="Age" k="age" required>
          <select value={form.age} onChange={(e) => set('age', e.target.value)} className={fieldClass('age')}>
            <option value="">Select…</option>
            {Array.from({ length: 23 }, (_, i) => 21 + i).map((a) => <option key={a}>{a}</option>)}
          </select>
        </Field>
        <Field errors={errors} label="Height" k="height">
          <select value={form.height} onChange={(e) => set('height', e.target.value)} className={fieldClass('height')}>
            <option value="">Select…</option>
            {[`4'10"`, `5'0"`, `5'2"`, `5'4"`, `5'6"`, `5'8"`, `5'10"`, `6'0"`, `6'2"`].map((h) => <option key={h}>{h}</option>)}
          </select>
        </Field>
      </div>
      <Field errors={errors} label="Marital status" k="maritalStatus">
        <select value={form.maritalStatus} onChange={(e) => set('maritalStatus', e.target.value)} className={fieldClass('maritalStatus')}>
          {['Never Married', 'Divorced', 'Widowed'].map((m) => <option key={m}>{m}</option>)}
        </select>
      </Field>
      <Field errors={errors} label="District" k="city" required>
        <select value={form.city} onChange={(e) => set('city', e.target.value)} className={fieldClass('city')}>
          <option value="">Select district…</option>
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </Field>
    </div>,

    // Step 1 — Religious details
    <div className="grid gap-5 sm:grid-cols-2" key="s1">
      <Field errors={errors} label="Religion" k="religion" required>
        <select value={form.religion} onChange={(e) => set('religion', e.target.value)} className={fieldClass('religion')}>
          <option value="">Select…</option>
          {['Hindu', 'Christian', 'Muslim', 'Other'].map((r) => <option key={r}>{r}</option>)}
        </select>
      </Field>
      <Field errors={errors} label="Community / Caste" k="community" required>
        <input value={form.community} onChange={(e) => set('community', e.target.value)} placeholder="e.g. Nair, Ezhava, Syro-Malabar, Mappila…" className={fieldClass('community')} />
      </Field>
      <Field errors={errors} label="Star (Nakshatra) — optional" k="star">
        <select value={form.star} onChange={(e) => set('star', e.target.value)} className={fieldClass('star')}>
          <option value="">Select star…</option>
          {STARS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field errors={errors} label="Mother tongue" k="motherTongue">
        <select value={form.motherTongue} onChange={(e) => set('motherTongue', e.target.value)} className={fieldClass('motherTongue')}>
          {['Malayalam', 'Tamil', 'Kannada', 'Tulu', 'Konkani', 'Other'].map((m) => <option key={m}>{m}</option>)}
        </select>
      </Field>
      <p className="rounded-md border border-saffron-200 bg-saffron-50 px-4 py-3 text-xs leading-relaxed text-ink/70 sm:col-span-2">
        These details help families find matches within their community and traditions. Star and
        jathakam details can be kept private and shared only after an interest is accepted.
      </p>
    </div>,

    // Step 2 — Professional details
    <div className="grid gap-5 sm:grid-cols-2" key="s2">
      <Field errors={errors} label="Highest education" k="educationLevel" required>
        <select value={form.educationLevel} onChange={(e) => set('educationLevel', e.target.value)} className={fieldClass('educationLevel')}>
          <option value="">Select…</option>
          {["Bachelor's", "Master's", 'Doctorate', 'CA / Professional', 'Diploma', 'Other'].map((e2) => <option key={e2}>{e2}</option>)}
        </select>
      </Field>
      <Field errors={errors} label="Degree & institution" k="degree">
        <input value={form.degree} onChange={(e) => set('degree', e.target.value)} placeholder="e.g. B.Tech, CUSAT" className={fieldClass('degree')} />
      </Field>
      <Field errors={errors} label="Profession" k="profession" required>
        <input value={form.profession} onChange={(e) => set('profession', e.target.value)} placeholder="e.g. Staff Nurse, Software Engineer" className={fieldClass('profession')} />
      </Field>
      <Field errors={errors} label="Annual income (optional)" k="income">
        <select value={form.income} onChange={(e) => set('income', e.target.value)} className={fieldClass('income')}>
          <option value="">Prefer not to say</option>
          {['₹3–6 LPA', '₹6–12 LPA', '₹12–20 LPA', '₹20–35 LPA', '₹35 LPA+', 'Earning abroad'].map((i) => <option key={i}>{i}</option>)}
        </select>
      </Field>
    </div>,

    // Step 3 — Photos
    <div key="s3">
      <p className="text-sm leading-relaxed text-inkmute">
        Profiles with photos receive up to <span className="font-black text-saffron-600">10× more interest</span>.
        Add at least one clear photo — you control who sees the rest.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {photos.map((grad, i) => (
          <div key={i} className={`relative flex aspect-square items-center justify-center rounded-md bg-gradient-to-br ${grad} shadow-inner`}>
            <span className="text-3xl font-black text-white/90">
              {(form.name || 'You').split(' ').map((w) => w[0]).join('')}
            </span>
            <button
              onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
              className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-800 text-white shadow transition hover:bg-brand-700"
              aria-label="Remove photo"
            >
              <XIcon className="w-3.5 h-3.5" />
            </button>
            {i === 0 && (
              <span className="absolute bottom-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-black text-brand-700">
                Profile photo
              </span>
            )}
          </div>
        ))}
        {photos.length < 4 && (
          <button
            onClick={addPhoto}
            className="flex aspect-square flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-saffron-300 text-saffron-500 transition hover:border-saffron-500 hover:bg-saffron-50 hover:text-saffron-600"
          >
            <span className="text-3xl font-light leading-none">+</span>
            <span className="text-xs font-black uppercase">Add photo</span>
          </button>
        )}
      </div>
      <p className="mt-4 text-xs text-inkmute">
        Demo note: uploads are mocked — tapping &ldquo;Add photo&rdquo; places a styled placeholder.
      </p>
    </div>,
  ]

  return (
    <div className="bg-panel">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="text-center">
          <h1 className="text-2xl font-black text-brand-700 sm:text-3xl">Create Your Profile</h1>
          <p className="mt-2 text-sm font-bold text-inkmute">
            Free to create · Takes under five minutes ·{' '}
            <span className="text-kmgreen-600">100% mobile-verified</span>
          </p>
        </div>

        {/* Progress indicator */}
        <ol className="mt-8 flex items-center">
          {STEPS.map((label, i) => (
            <li key={label} className={`flex items-center ${i < STEPS.length - 1 ? 'flex-1' : ''}`}>
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black transition ${
                    i < step
                      ? 'bg-kmgreen-500 text-white shadow-sm'
                      : i === step
                        ? 'bg-saffron-500 text-white shadow-md ring-4 ring-saffron-100'
                        : 'bg-neutral-200 text-inkmute'
                  }`}
                >
                  {i < step ? <CheckIcon className="w-4 h-4" /> : i + 1}
                </span>
                <span className={`hidden text-[11px] font-bold sm:block ${i === step ? 'text-brand-700' : 'text-inkmute'}`}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span className={`mx-2 mb-5 h-0.5 flex-1 rounded sm:mb-0 sm:-mt-5 ${i < step ? 'bg-kmgreen-500' : 'bg-neutral-200'}`} />
              )}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-center text-xs font-black text-saffron-600 sm:hidden">
          Step {step + 1} of 4 — {STEPS[step]}
        </p>

        {/* Step card */}
        <div className="fade-up mt-8 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm sm:p-8" key={step}>
          <h2 className="mb-6 border-b border-neutral-100 pb-3 text-xl font-black text-brand-700">{STEPS[step]}</h2>
          {steps[step]}
        </div>

        {/* Wizard controls */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="rounded-sm border border-neutral-300 px-6 py-2.5 text-sm font-black uppercase text-ink/70 transition enabled:hover:border-saffron-500 enabled:hover:text-saffron-600 disabled:opacity-40"
          >
            Back
          </button>
          {step < 3 ? (
            <button
              onClick={next}
              className="rounded-sm bg-saffron-500 px-8 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-saffron-600"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={finish}
              className="rounded-sm bg-kmgreen-500 px-8 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-md transition hover:bg-kmgreen-600"
            >
              Finish & See My Matches
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
