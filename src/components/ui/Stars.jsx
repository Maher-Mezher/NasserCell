import './Stars.css'

// Shows part of a star too, for scores such as 4.4.
export default function Stars({ value, label }) {
  return (
    <span className="stars" role="img" aria-label={label} style={{ '--fill': `${(value / 5) * 100}%` }} />
  )
}
