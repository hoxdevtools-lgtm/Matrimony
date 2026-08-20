import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { BellIcon, CrownIcon, MenuIcon, XIcon } from './Icons'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const {
    showToast, notifications, markAllNotificationsRead, markNotificationRead,
    isPremium, lang, setLang, t,
  } = useApp()
  const navigate = useNavigate()
  const unread = notifications.filter((n) => !n.read).length

  const links = [
    { to: '/', label: t('Home', 'ഹോം'), end: true },
    { to: '/browse', label: t('Search Matches', 'തിരയുക') },
    { to: '/dashboard', label: t('My Matches', 'എന്റെ മാച്ചുകൾ') },
    { to: '/messages', label: t('Messages', 'സന്ദേശങ്ങൾ') },
  ]

  const langToggle = (
    <div className="flex items-center gap-0.5 rounded-full border border-neutral-200 bg-white p-0.5">
      {[
        { v: 'en', l: 'EN' },
        { v: 'ml', l: 'മലയാളം' },
      ].map((o) => (
        <button
          key={o.v}
          onClick={() => setLang(o.v)}
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-black transition ${
            lang === o.v ? 'bg-saffron-500 text-white' : 'text-inkmute hover:text-saffron-600'
          }`}
        >
          {o.l}
        </button>
      ))}
    </div>
  )

  const openNotification = (n) => {
    markNotificationRead(n.id)
    setBellOpen(false)
    setOpen(false)
    navigate(n.link)
  }

  const bell = (
    <div className="relative">
      <button
        onClick={() => setBellOpen((b) => !b)}
        className="relative rounded-full p-2 text-brand-700 transition hover:bg-peachlight"
        aria-label="Notifications"
      >
        <BellIcon className="w-5 h-5" />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-blood px-1 text-[9px] font-black text-white">
            {unread}
          </span>
        )}
      </button>
      {bellOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setBellOpen(false)} />
          <div className="fade-up absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-2.5">
              <span className="text-xs font-black uppercase tracking-wide text-brand-700">Notifications</span>
              <button
                onClick={markAllNotificationsRead}
                className="text-[11px] font-black text-saffron-600 hover:underline"
              >
                Mark all read
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => openNotification(n)}
                  className={`flex w-full items-start gap-2.5 border-b border-neutral-50 px-4 py-3 text-left transition hover:bg-panel ${
                    n.read ? 'opacity-70' : ''
                  }`}
                >
                  <span className={`mt-1.5 h-2 w-2 flex-none rounded-full ${n.read ? 'bg-neutral-200' : 'bg-saffron-500'}`} />
                  <span>
                    <span className="block text-xs font-bold text-ink">{n.text}</span>
                    <span className="block text-[10px] text-inkmute">{n.time}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Thin top strip */}
      <div className="border-b border-neutral-100 bg-panel">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-3 px-4 text-[11px] text-inkmute sm:px-6 lg:px-8">
          <span className="hidden sm:inline">{t('From Kalyanam Group — trusted by Malayalees worldwide', 'മലയാളികളുടെ വിശ്വസ്ത വിവാഹ സേവനം')}</span>
          <div className="flex items-center gap-3">
            {langToggle}
            <button onClick={() => showToast('Coming soon in the full version')} className="font-bold text-saffron-600 hover:text-saffron-700">
              {t('Help', 'സഹായം')}
            </button>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className="text-2xl font-black tracking-tight">
            <span className="text-brand-700">Kerala</span>
            <span className="text-saffron-500">Kalyanam</span>
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-inkmute">
            {t('The trusted matrimony for Malayalees', 'വിശ്വസ്ത മാട്രിമോണി')}
            {isPremium && (
              <span className="flex items-center gap-0.5 rounded-full bg-rating/15 px-1.5 py-0.5 text-[9px] font-black tracking-normal text-saffron-700 ring-1 ring-rating/50">
                <CrownIcon className="w-2.5 h-2.5 text-rating" /> PREMIUM
              </span>
            )}
          </span>
        </Link>

        <div className="hidden items-center gap-5 md:flex">
          <nav className="flex items-center gap-5">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `border-b-2 pb-1 text-sm font-bold transition-colors ${
                    isActive
                      ? 'border-saffron-500 text-brand-700'
                      : 'border-transparent text-ink/70 hover:text-saffron-600'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          {bell}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                showToast('Logged in as demo member')
                navigate('/dashboard')
              }}
              className="rounded-full bg-saffron-500 px-5 py-2 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
            >
              {t('Login', 'ലോഗിൻ')}
            </button>
            <Link
              to="/register"
              className="rounded-full bg-kmgreen-500 px-5 py-2 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-kmgreen-600"
            >
              {t('Register Free', 'സൗജന്യ രജിസ്ട്രേഷൻ')}
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          {bell}
          <button
            className="rounded-lg p-2 text-brand-700"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <XIcon className="w-6 h-6" /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-neutral-100 bg-white px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-bold ${
                    isActive ? 'bg-peachlight text-brand-700' : 'text-ink/70'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-kmgreen-500 px-5 py-2.5 text-center text-sm font-black uppercase text-white"
            >
              {t('Register Free', 'സൗജന്യ രജിസ്ട്രേഷൻ')}
            </Link>
            <button
              onClick={() => {
                setOpen(false)
                showToast('Logged in as demo member')
                navigate('/dashboard')
              }}
              className="rounded-full bg-saffron-500 px-5 py-2.5 text-center text-sm font-black uppercase text-white"
            >
              {t('Login', 'ലോഗിൻ')}
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
