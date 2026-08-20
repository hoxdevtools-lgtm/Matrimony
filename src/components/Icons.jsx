// Small inline icon set so the demo has zero icon dependencies.

export const HeartIcon = ({ className = 'w-5 h-5', filled = false }) => (
  <svg className={className} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.6c0 5.2-7.2 9.9-9 11-1.8-1.1-9-5.8-9-11a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 8.6Z" />
  </svg>
)

export const BookmarkIcon = ({ className = 'w-5 h-5', filled = false }) => (
  <svg className={className} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.6 3.6H6.4c-.5 0-.9.4-.9.9v15.9l6.5-3.8 6.5 3.8V4.5c0-.5-.4-.9-.9-.9Z" />
  </svg>
)

export const VerifiedIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M8.6 3.8a4 4 0 0 1 6.8 0 4 4 0 0 0 2.5 1.4 4 4 0 0 1 3 5.1 4 4 0 0 0 0 2.9 4 4 0 0 1-3 5.1 4 4 0 0 0-2.5 1.5 4 4 0 0 1-6.8 0 4 4 0 0 0-2.5-1.5 4 4 0 0 1-3-5.1 4 4 0 0 0 0-2.9 4 4 0 0 1 3-5.1 4 4 0 0 0 2.5-1.4Zm7 6.9a.9.9 0 1 0-1.4-1.2l-3.4 4-1.5-1.5a.9.9 0 0 0-1.3 1.3l2.2 2.2a.9.9 0 0 0 1.3 0l4.1-4.8Z" clipRule="evenodd" />
  </svg>
)

export const ChatIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10.5h8M8 14h5m-9.3 5.7 2.2-2.2A2 2 0 0 1 7.3 17H18a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v11.9c0 .6.7.9 1.1.5l-.4-.7Z" />
  </svg>
)

export const CrownIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 7.5 8 11l4-5.5L16 11l4-3.5-1.3 9a1.5 1.5 0 0 1-1.5 1.3H6.8a1.5 1.5 0 0 1-1.5-1.3L4 7.5Z" />
  </svg>
)

export const FilterIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" d="M4 6.5h16M7 12h10m-7 5.5h4" />
  </svg>
)

export const XIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const MenuIcon = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const CheckIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)

export const ChevronDownIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
  </svg>
)

export const ArrowRightIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16m0 0-6-6m6 6-6 6" />
  </svg>
)

export const LockIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
    <path strokeLinecap="round" d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
  </svg>
)

export const BellIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17.5H9m6 0H4.8c-.7 0-1.1-.8-.7-1.4l1.1-1.6a2 2 0 0 0 .35-1.13V9.5a6.45 6.45 0 0 1 12.9 0v3.87c0 .4.12.8.35 1.13l1.1 1.6c.4.6 0 1.4-.7 1.4H15Zm-1 2.5a2 2 0 0 1-4 0" />
  </svg>
)

export const SendIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.4 20.4 20.9 12.6c.6-.3.6-1 0-1.3L3.4 3.5c-.6-.3-1.2.3-1 .9l2.1 6.4c.1.3.3.5.6.5l8.4.7-8.4.7c-.3 0-.5.2-.6.5l-2.1 6.3c-.2.6.4 1.2 1 .9Z" />
  </svg>
)

export const EyeIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const SparkleIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.5c.5 3.9 1.6 5 5.5 5.5-3.9.5-5 1.6-5.5 5.5-.5-3.9-1.6-5-5.5-5.5 3.9-.5 5-1.6 5.5-5.5ZM6 13.5c.3 2.3 1 3 3.3 3.3-2.3.3-3 1-3.3 3.3-.3-2.3-1-3-3.3-3.3 2.3-.3 3-1 3.3-3.3ZM17.5 14c.3 2 .8 2.6 2.9 2.9-2 .3-2.6.8-2.9 2.9-.3-2-.8-2.6-2.9-2.9 2-.3 2.6-.8 2.9-2.9Z" />
  </svg>
)
