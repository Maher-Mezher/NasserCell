import { useId } from 'react'
import './SignalMark.css'

const ARCS = ['M34 69C34 48 48 34 68 34', 'M21 69C21 42 40 21 68 21', 'M8 69C8 35 32 8 68 8']
const LETTER = 'M50 104V66a16 16 0 0 1 32 0V88a15 15 0 0 0 30 0V48'

// The shop's logo symbol. `draw` makes the lines draw themselves once.
export default function SignalMark({ draw = false, plain = false, className = '' }) {
  const id = useId()
  return (
    <svg className={`signal-mark ${draw ? 'signal-mark--draw' : ''} ${className}`} viewBox="0 0 120 112" aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="112" y2="0">
          <stop offset="0.35" stopColor="#f2a52e" />
          <stop offset="0.7" stopColor="#db4f6e" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={plain ? 'currentColor' : `url(#${id})`} strokeWidth="8" strokeLinecap="round">
        <path d={LETTER} pathLength="1" />
        {ARCS.map((d) => <path key={d} d={d} pathLength="1" />)}
      </g>
    </svg>
  )
}
