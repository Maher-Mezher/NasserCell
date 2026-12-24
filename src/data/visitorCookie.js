// Remembers a returning visitor, only after they press Accept.
// It holds how many days they visited and the last date. No name, no number.
const NAME = 'nassercell-visitor'
const DAYS = 180

function write(value, maxAge) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${NAME}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`
}

export function readVisitor() {
  const [, visits, last] = document.cookie.match(new RegExp(`(?:^|; )${NAME}=(\\d+)\\.([\\d-]+)`)) ?? []
  return visits ? { visits: Number(visits), last } : null
}

export function rememberVisitor() {
  const today = new Date().toISOString().slice(0, 10)
  const visitor = readVisitor()
  const visits = (visitor?.visits ?? 0) + (visitor?.last === today ? 0 : 1)
  write(`${visits}.${today}`, DAYS * 24 * 60 * 60)
}

export function forgetVisitor() {
  write('', 0)
}
