// The app's display name, in one place.
//
// This build is a fork of openGym (AGPL-3.0, github.com/DuarteSantos8/openGym) shown under its own
// name. The locale packs and many source strings still say "openGym": rather than rewrite every
// pack, t() and tn() pass their result through brandName(), which swaps the name in what the user
// reads. File and folder names (Documents/openGym), URLs and data-format markers (backup index,
// CSV and FIT headers) keep the original word, so backups and imports stay compatible.
export const APP_NAME = 'Patali Return Club'
export const UPSTREAM_NAME = 'openGym'

// No lookbehind here: Safari before 16.4 (the iOS app runs on 15.5) rejects it at parse time,
// which would stop the whole bundle from loading. The character before the match is captured.
const WORD = /(^|[^\w/.\-])openGym(?![\w/\-]|\.[a-z])/g
// English article: "an openGym backup" reads "a Patali Return Club backup".
const ARTICLE = /\b([Aa])n (?=openGym(?![\w/\-]|\.[a-z]))/g
const NEEDS_AN = /^[aeiou]/i.test(APP_NAME)

/** The text with the upstream name replaced by this app's name, where it is shown as a name. */
export function brandName(s) {
  if (typeof s !== 'string' || !s.includes(UPSTREAM_NAME)) return s
  if (!NEEDS_AN) s = s.replace(ARTICLE, '$1 ')
  return s.replace(WORD, (_, before) => before + APP_NAME)
}
