import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { SEEDED_RECEIVED, SEEDED_NOTIFICATIONS, CANNED_REPLIES } from '../data/profiles'

const AppContext = createContext(null)

const nowTime = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

export function AppProvider({ children }) {
  // ids of profiles the user has expressed interest in
  const [interestsSent, setInterestsSent] = useState([4, 11])
  // ids of shortlisted profiles
  const [shortlisted, setShortlisted] = useState([1, 15])
  // incoming interests: { id, status: 'pending' | 'accepted' | 'declined' }
  // Arun Nair (10) starts accepted so the Messages inbox has a live conversation.
  const [received, setReceived] = useState(
    SEEDED_RECEIVED.map((id) => ({ id, status: id === 10 ? 'accepted' : 'pending' }))
  )
  // daily-match decisions: { [profileId]: 'accepted' | 'declined' }
  const [dailyDecisions, setDailyDecisions] = useState({})
  // chat threads: { [profileId]: [{ from: 'me'|'them', text, time }] }
  const [messages, setMessages] = useState({
    10: [
      { from: 'them', text: 'Namaskaram! I saw your profile and our families seem so alike. Would love to know more about you. 😊', time: '10:24 AM' },
    ],
  })
  const [notifications, setNotifications] = useState(SEEDED_NOTIFICATIONS)
  // most-recently opened profiles, newest first
  const [recentlyViewed, setRecentlyViewed] = useState([])
  // set after completing the registration wizard
  const [userName, setUserName] = useState('')
  // demo premium membership — activated from the Plans page, unlocks gated features
  const [isPremium, setIsPremium] = useState(false)
  // UI language: 'en' | 'ml'
  const [lang, setLang] = useState('en')
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const activatePremium = useCallback(() => setIsPremium(true), [])

  // Tiny bilingual helper: t('English text', 'മലയാളം') — falls back to English
  const t = useCallback((en, ml) => (lang === 'ml' && ml ? ml : en), [lang])

  const showToast = useCallback((message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const toggleInterest = useCallback((id) => {
    setInterestsSent((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }, [])

  const toggleShortlist = useCallback((id) => {
    setShortlisted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }, [])

  const respondToInterest = useCallback((id, status) => {
    setReceived((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
  }, [])

  const decideDailyMatch = useCallback((id, decision) => {
    setDailyDecisions((prev) => ({ ...prev, [id]: decision }))
  }, [])

  // A chat is unlocked once an interest is accepted in either direction
  const isConnected = useCallback(
    (id) =>
      received.some((r) => r.id === id && r.status === 'accepted') ||
      dailyDecisions[id] === 'accepted',
    [received, dailyDecisions]
  )

  const sendMessage = useCallback((id, text) => {
    setMessages((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), { from: 'me', text, time: nowTime() }],
    }))
    // canned auto-reply keeps the demo conversation alive
    setTimeout(() => {
      setMessages((prev) => {
        const thread = prev[id] || []
        const replyIdx = thread.filter((m) => m.from === 'them').length % CANNED_REPLIES.length
        return {
          ...prev,
          [id]: [...thread, { from: 'them', text: CANNED_REPLIES[replyIdx], time: nowTime() }],
        }
      })
    }, 1400)
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((ns) => ns.map((n) => ({ ...n, read: true })))
  }, [])

  const markNotificationRead = useCallback((id) => {
    setNotifications((ns) => ns.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const trackView = useCallback((id) => {
    setRecentlyViewed((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 6))
  }, [])

  const value = {
    interestsSent,
    shortlisted,
    received,
    dailyDecisions,
    messages,
    notifications,
    recentlyViewed,
    userName,
    setUserName,
    isPremium,
    activatePremium,
    lang,
    setLang,
    t,
    toast,
    showToast,
    toggleInterest,
    toggleShortlist,
    respondToInterest,
    decideDailyMatch,
    isConnected,
    sendMessage,
    markAllNotificationsRead,
    markNotificationRead,
    trackView,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
