import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getProfile, profileCode } from '../data/profiles'
import { ArrowRightIcon, SendIcon, VerifiedIcon } from '../components/Icons'

export default function Messages() {
  const { received, dailyDecisions, messages, sendMessage, isPremium } = useApp()
  const [searchParams] = useSearchParams()
  const paramId = Number(searchParams.get('with'))

  // Everyone the user is connected with (accepted in either direction).
  // Premium members can also open a thread with anyone they navigated from.
  const connectedIds = [
    ...new Set([
      ...received.filter((r) => r.status === 'accepted').map((r) => r.id),
      ...Object.entries(dailyDecisions)
        .filter(([, d]) => d === 'accepted')
        .map(([id]) => Number(id)),
      ...Object.keys(messages).map(Number),
      ...(isPremium && paramId && getProfile(paramId) ? [paramId] : []),
    ]),
  ]
  const [activeId, setActiveId] = useState(
    connectedIds.includes(paramId) ? paramId : connectedIds[0] ?? null
  )
  const [draft, setDraft] = useState('')
  const [showThreadMobile, setShowThreadMobile] = useState(Boolean(paramId))
  const scrollRef = useRef(null)

  const active = activeId ? getProfile(activeId) : null
  const thread = activeId ? messages[activeId] || [] : []

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [thread.length, activeId])

  const send = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text || !activeId) return
    sendMessage(activeId, text)
    setDraft('')
  }

  if (connectedIds.length === 0) {
    return (
      <div className="bg-panel">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <span className="text-5xl">💬</span>
          <h1 className="mt-4 text-2xl font-black text-brand-700">No conversations yet</h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-inkmute">
            Chat unlocks when an interest is accepted by both families. Accept an interest from
            your dashboard, or send one to a profile you like.
          </p>
          <Link
            to="/dashboard"
            className="mt-6 inline-flex items-center gap-1.5 rounded-sm bg-saffron-500 px-7 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-saffron-600"
          >
            Go to My Matches <ArrowRightIcon />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-panel">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-black text-brand-700 sm:text-3xl">Messages</h1>
        <p className="mt-1 text-sm text-inkmute">
          Private, family-friendly conversations with your accepted matches
        </p>

        <div className="mt-5 flex h-[34rem] overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
          {/* Conversation list */}
          <aside className={`w-full flex-none border-r border-neutral-200 sm:w-80 ${showThreadMobile ? 'hidden sm:block' : 'block'}`}>
            <div className="border-b border-neutral-100 px-4 py-3 text-xs font-black uppercase tracking-wide text-inkmute">
              Connected matches ({connectedIds.length})
            </div>
            <div className="slim-scroll h-[calc(100%-2.6rem)] overflow-y-auto">
              {connectedIds.map((id) => {
                const p = getProfile(id)
                const t = messages[id] || []
                const last = t[t.length - 1]
                return (
                  <button
                    key={id}
                    onClick={() => { setActiveId(id); setShowThreadMobile(true) }}
                    className={`flex w-full items-center gap-3 border-b border-neutral-50 px-4 py-3 text-left transition ${
                      activeId === id ? 'bg-saffron-50/70' : 'hover:bg-panel'
                    }`}
                  >
                    <img src={p.img} alt="" className="h-11 w-11 flex-none rounded-full object-cover ring-1 ring-neutral-200" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1 text-sm font-black text-ink">
                        <span className="truncate">{p.name}</span>
                        {p.verified && <VerifiedIcon className="w-3.5 h-3.5 flex-none text-saffron-500" />}
                      </span>
                      <span className="block truncate text-xs text-inkmute">
                        {last ? `${last.from === 'me' ? 'You: ' : ''}${last.text}` : 'Say hello 👋'}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </aside>

          {/* Thread */}
          <section className={`min-w-0 flex-1 flex-col ${showThreadMobile ? 'flex' : 'hidden sm:flex'}`}>
            {active ? (
              <>
                <div className="flex flex-none items-center gap-3 border-b border-neutral-200 px-4 py-3">
                  <button onClick={() => setShowThreadMobile(false)} className="text-lg font-black text-saffron-600 sm:hidden" aria-label="Back to conversations">
                    ‹
                  </button>
                  <img src={active.img} alt="" className="h-10 w-10 rounded-full object-cover ring-1 ring-neutral-200" />
                  <div className="min-w-0">
                    <Link to={`/profile/${active.id}`} className="block truncate text-sm font-black text-brand-700 hover:text-saffron-600">
                      {active.name}, {active.age}
                    </Link>
                    <p className="text-[11px] font-bold text-inkmute">
                      {profileCode(active.id)} · {active.lastActive}
                    </p>
                  </div>
                  <span className="ml-auto rounded-full bg-kmgreen-50 px-2.5 py-1 text-[10px] font-black uppercase text-kmgreen-700">
                    Connected
                  </span>
                </div>

                <div ref={scrollRef} className="slim-scroll flex-1 space-y-2.5 overflow-y-auto bg-panel/60 px-4 py-4">
                  <p className="mx-auto w-fit rounded-full bg-white px-3.5 py-1 text-[10px] font-bold text-inkmute shadow-sm">
                    Interest accepted — you are now connected 🎉
                  </p>
                  {thread.map((m, i) => (
                    <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[78%] rounded-lg px-3.5 py-2 text-sm shadow-sm ${
                          m.from === 'me'
                            ? 'rounded-br-none bg-saffron-500 text-white'
                            : 'rounded-bl-none bg-white text-ink'
                        }`}
                      >
                        <p className="leading-relaxed">{m.text}</p>
                        <p className={`mt-0.5 text-right text-[9px] font-bold ${m.from === 'me' ? 'text-white/70' : 'text-inkmute'}`}>
                          {m.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={send} className="flex flex-none items-center gap-2.5 border-t border-neutral-200 px-4 py-3">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Message ${active.name.replace('Dr. ', '').split(' ')[0]}…`}
                    className="min-w-0 flex-1 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-100"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-kmgreen-500 text-white shadow-sm transition enabled:hover:bg-kmgreen-600 disabled:opacity-40"
                    aria-label="Send message"
                  >
                    <SendIcon className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center text-sm text-inkmute">
                Select a conversation
              </div>
            )}
          </section>
        </div>

        <p className="mt-3 text-center text-[11px] text-inkmute">
          Demo note: replies are simulated. Messaging all matches freely is a Premium feature in the full version.
        </p>
      </div>
    </div>
  )
}
