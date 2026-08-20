# Kerala Kalyanam — Matrimony Platform Demo

A polished, clickable frontend demo of a Malayalee matchmaking platform, built for a client
pitch. Styled after keralamatrimony.com (colors, layout, and page structure), with a distinct
brand name. Everything runs on hardcoded data — no backend, no API calls, no real auth.

## Run it

```
npm install
npm run dev
```

Then open the printed localhost URL. Responsive from 375px (phone) to 1440px+ (laptop).

## Stack

- React 18 + Vite
- Tailwind CSS v4
- React Router v6
- Font: Lato · Dummy data in `src/data/profiles.js` (18 Kerala profiles, stories, FAQs)

## Color code (sampled from keralamatrimony.com)

| Token | Hex | Use |
| --- | --- | --- |
| brand-700 | `#9D3100` | Deep brand — logo, headings, dark bands |
| saffron-500 | `#ED6402` | Primary orange — buttons, links, active states |
| kmgreen-500 | `#009F3A` | "Register Free" / "Send Interest" green CTAs |
| rating | `#FF9800` | Stars, highlights on dark backgrounds |
| blood | `#A40F0F` | Error / decline accents |
| peach `#F9DACF` · panel `#F7F8FB` | | Tinted section backgrounds |
| ink `#333` · inkmute `#777` | | Text on white |

## Screens

| Route | Screen |
| --- | --- |
| `/` | Home — hero with "Register Free" card (prefills the wizard), trust stats, happy-marriages strip, quick search, Assisted Service, Elite band, app-download strip, success stories, FAQ accordion |
| `/browse` | Search — working client-side filters incl. Star/nakshatra (sidebar / mobile drawer), sort, live count, horizontal KM-style result rows, empty state |
| `/profile/:id` | Profile — gallery with privacy-locked photos, tabbed sections incl. Horoscope/jathakam, sticky action bar (Send Interest / Shortlist / Premium chat), similar profiles |
| `/register` | 4-step wizard (Basic → Religious → Professional → Photos) with validation and mock upload → lands on Dashboard |
| `/dashboard` | My Matches — completeness meter, Daily Matches / Interests Received / Sent / Shortlisted tabs with Accept·Decline actions, "Who viewed your profile" (premium-locked), "Recently viewed", one premium teaser |
| `/messages` | Chat inbox — unlocked per match once an interest is accepted; sending works locally with simulated replies |
| `/plans` | Premium plans (Gold / Diamond / Platinum) with a demo checkout — activating actually unlocks premium features across the app |
| `/compare` | Side-by-side comparison table of shortlisted profiles |

## Feature highlights

- **Porutham checker** — "🪔 Check Porutham" on any Hindu profile opens a 10-porutham star-match
  modal (Dina, Gana, Rajju…) with a deterministic score out of 10 and verdict.
- **Messages** — connected matches (accepted interests, either direction) get a real chat
  thread; replies are simulated after ~1.4s. Chat on non-connected profiles shows the Premium teaser.
- **Notifications bell** — unread badge, dropdown, mark-all-read; items deep-link into the app.
- **Who viewed your profile** — first viewer revealed, the rest blurred behind Premium.
- **Search by Profile ID** — enter e.g. `KK107330` on the Search page to jump straight to a profile.
- **Recently viewed** — the dashboard tracks profiles you open this session.
- **Working premium upgrade** — choose a plan on `/plans`, "Activate Demo Access", and the app
  genuinely unlocks: PREMIUM chip in the header, profile viewers unblur, chat opens with any
  profile, and upgrade teasers disappear.
- **EN / മലയാളം toggle** — in the header top strip; translates the navbar, hero, register card,
  search heading, stories heading, FAQ heading, and footer disclaimer (Noto Sans Malayalam).
- **Match score** — deterministic compatibility badge (72–98%) on search rows, profile pages,
  and the compare table.
- **Compare shortlisted** — "Compare all" on the dashboard's Shortlisted tab opens a side-by-side
  table (age, star, education, diet…) with remove buttons.
- **Report / Block** — a safety modal on every profile with reasons and an optional block.

## Demo notes

- Interest, shortlist, accept/decline, and wizard state live in React context — they persist
  while navigating and reset on page reload.
- Every button does something: navigates, toggles state, opens the Premium teaser, or shows a
  "Coming soon in the full version" toast.
- Portraits load from randomuser.me, so an internet connection is needed for images.
