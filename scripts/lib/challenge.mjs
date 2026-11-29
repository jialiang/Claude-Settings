// Recognises bot-check pages (Cloudflare and similar) that stand in for the real one.

// Page titles these checks show while they decide whether to let a visitor through.
// Matched anywhere in the title: some sites prefix their name ("Reddit - Prove your humanity").
const CHALLENGE_TITLES = [
  'Just a moment',
  'Attention Required',
  'Checking your browser',
  'One moment, please',
  'Prove your humanity',
]

export const isChallengeTitle = title => CHALLENGE_TITLES.some(phrase => title.includes(phrase))

// Cloudflare's challenge script defines this variable. Ordinary pages served
// through Cloudflare don't, so it is safe to look for in raw HTML.
export const hasChallengeScript = html => html.includes('_cf_chl_opt')
