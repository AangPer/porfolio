const briefcasePath =
  'M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1ZM3 12h18M12 11v2'

const squares = [
  { x: 330, y: 56, fill: 'white' },
  { x: 372, y: 98, fill: 'white' },
  { x: 72, y: 296, fill: 'white' },
  { x: 114, y: 338, fill: 'white' },
  { x: 156, y: 380, fill: 'white' },
  { x: 18, y: 146, fill: '#19DDFA' },
  { x: 390, y: 228, fill: '#19DDFA' },
  { x: 336, y: 356, fill: '#19DDFA' },
  { x: 120, y: 66, fill: '#19DDFA' }
]

export default function OrbArt({
  briefcase: showBriefcase = false
}: {
  briefcase?: boolean
}) {
  return (
    <svg
      viewBox="0 0 468 468"
      className="h-full w-full overflow-hidden rounded-full"
      aria-hidden="true"
    >
      {squares.map(({ x, y, fill }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="42"
          height="42"
          rx="10"
          fill={fill}
        />
      ))}
      {showBriefcase && (
        <path
          d={briefcasePath}
          transform="translate(138 138) scale(8)"
          fill="none"
          stroke="#0C0C0C"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}
