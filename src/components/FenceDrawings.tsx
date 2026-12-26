type DrawingProps = {
  className?: string
  title: string
}

export function CedarFenceDrawing({ className, title }: DrawingProps) {
  const pickets = Array.from({ length: 14 }, (_, i) => i)

  return (
    <svg
      className={className}
      viewBox="0 0 640 520"
      role="img"
      aria-label={title}
    >
      <rect width="640" height="520" fill="#243024" />
      <rect y="392" width="640" height="128" fill="#314033" />
      <ellipse cx="520" cy="86" rx="90" ry="28" fill="#2d3b2c" />
      {pickets.map((i) => {
        const x = 28 + i * 42
        const top = 78 + (i % 3) * 4
        return (
          <g key={i}>
            <rect x={x} y={top} width="30" height="330" fill={i % 2 === 0 ? '#b45a38' : '#9a4e32'} />
            <polygon
              points={`${x},${top} ${x + 15},${top - 18} ${x + 30},${top}`}
              fill={i % 2 === 0 ? '#c46a44' : '#a85636'}
            />
          </g>
        )
      })}
      <rect x="20" y="168" width="600" height="18" fill="#6f3724" />
      <rect x="20" y="292" width="600" height="18" fill="#6f3724" />
      <rect x="18" y="70" width="22" height="350" fill="#5a2e1e" />
      <rect x="600" y="70" width="22" height="350" fill="#5a2e1e" />
    </svg>
  )
}

export function ChainLinkDrawing({ className, title }: DrawingProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 240"
      role="img"
      aria-label={title}
    >
      <rect width="420" height="240" fill="#e7dfd1" />
      <rect x="28" y="36" width="10" height="168" fill="#5b6156" />
      <rect x="382" y="36" width="10" height="168" fill="#5b6156" />
      <rect x="28" y="36" width="364" height="8" fill="#5b6156" />
      <rect x="28" y="196" width="364" height="8" fill="#5b6156" />
      {Array.from({ length: 9 }, (_, row) =>
        Array.from({ length: 14 }, (_, col) => {
          const x = 48 + col * 24
          const y = 56 + row * 16
          return (
            <path
              key={`${row}-${col}`}
              d={`M${x} ${y} l10 8 l-10 8 l-10 -8 z`}
              fill="none"
              stroke="#6d7468"
              strokeWidth="1.4"
            />
          )
        }),
      )}
    </svg>
  )
}

export function VinylFenceDrawing({ className, title }: DrawingProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 240"
      role="img"
      aria-label={title}
    >
      <rect width="420" height="240" fill="#dfe6dc" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={36 + i * 44}
          y="48"
          width="34"
          height="150"
          fill="#f7f4ee"
          stroke="#cfc6b6"
        />
      ))}
      <rect x="28" y="78" width="364" height="12" fill="#efe8dc" stroke="#cfc6b6" />
      <rect x="28" y="156" width="364" height="12" fill="#efe8dc" stroke="#cfc6b6" />
      <rect x="24" y="40" width="16" height="168" fill="#f3eee6" stroke="#cfc6b6" />
      <rect x="380" y="40" width="16" height="168" fill="#f3eee6" stroke="#cfc6b6" />
    </svg>
  )
}

export function OrnamentalDrawing({ className, title }: DrawingProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 220"
      role="img"
      aria-label={title}
    >
      <rect width="420" height="220" fill="#2a3528" />
      <rect x="24" y="58" width="372" height="8" fill="#c9c2b4" />
      <rect x="24" y="168" width="372" height="8" fill="#c9c2b4" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 36 + i * 23
        return (
          <g key={i}>
            <rect x={x} y="50" width="5" height="132" fill="#d8d1c4" />
            <polygon points={`${x - 3},50 ${x + 2.5},36 ${x + 8},50`} fill="#d8d1c4" />
          </g>
        )
      })}
    </svg>
  )
}

export function GateDrawing({ className, title }: DrawingProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 220"
      role="img"
      aria-label={title}
    >
      <rect width="420" height="220" fill="#efe6d8" />
      <rect x="36" y="28" width="18" height="168" fill="#6f3724" />
      <rect x="366" y="28" width="18" height="168" fill="#6f3724" />
      <rect x="70" y="40" width="128" height="150" fill="none" stroke="#9a4e32" strokeWidth="8" />
      <rect x="222" y="40" width="128" height="150" fill="none" stroke="#9a4e32" strokeWidth="8" />
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={`l-${i}`} x={82 + i * 22} y="52" width="12" height="126" fill="#b45a38" />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={`r-${i}`} x={234 + i * 22} y="52" width="12" height="126" fill="#b45a38" />
      ))}
      <circle cx="186" cy="118" r="5" fill="#3a322b" />
      <circle cx="234" cy="118" r="5" fill="#3a322b" />
    </svg>
  )
}
