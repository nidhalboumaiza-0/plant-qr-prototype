import React from 'react'

const POT = '#C8754B'
const POT_D = '#B8623C'

function Pot({ y = 196 }) {
  return (
    <g>
      <path d={`M82 ${y - 34} h76 l-9 34 h-58 z`} fill={POT} />
      <rect x="76" y={y - 44} width="88" height="16" rx="8" fill={POT_D} />
      <ellipse cx="120" cy={y + 2} rx="48" ry="6" fill="rgba(0,0,0,.12)" />
    </g>
  )
}

function Tree({ f }) {
  return (
    <g>
      <rect x="113" y="106" width="14" height="60" rx="6" fill="#8a6446" />
      <circle cx="120" cy="82" r="50" fill={f[0]} />
      <circle cx="82" cy="102" r="34" fill={f[0]} />
      <circle cx="158" cy="100" r="36" fill={f[0]} />
      <circle cx="108" cy="66" r="22" fill={f[1]} />
      <circle cx="150" cy="86" r="16" fill={f[1]} />
      <circle cx="80" cy="102" r="14" fill={f[1]} />
    </g>
  )
}

function Palm({ f }) {
  const fronds = [-172, -146, -120, -92, -64, -36, -10, 14, 160]
  return (
    <g>
      <path d="M116 168 C112 140 116 112 120 92 L126 92 C128 116 126 142 126 168 z" fill="#8a6446" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="113" y={104 + i * 11} width="16" height="3" rx="1.5" fill="rgba(0,0,0,.14)" />
      ))}
      <g transform="translate(122 90)">
        {fronds.map((a, i) => (
          <ellipse key={a} cx="38" cy="0" rx="42" ry="9" fill={i % 2 ? f[1] : f[0]} transform={`rotate(${a})`} />
        ))}
        <circle r="9" fill={f[0]} />
      </g>
    </g>
  )
}

function Flower({ f, bloom, rose }) {
  const spots = [[92, 92], [124, 70], [152, 96], [108, 122], [140, 126], [120, 100]]
  return (
    <g>
      <circle cx="120" cy="112" r="52" fill={f[0]} />
      <circle cx="86" cy="126" r="30" fill={f[0]} />
      <circle cx="156" cy="124" r="32" fill={f[0]} />
      <circle cx="116" cy="92" r="26" fill={f[1]} opacity=".85" />
      {spots.map(([x, y], i) => (
        <g key={i}>
          {rose ? (
            <>
              <circle cx={x} cy={y} r="13" fill={bloom[0]} />
              <circle cx={x} cy={y} r="8" fill={bloom[1]} />
              <circle cx={x} cy={y} r="3.5" fill={bloom[0]} />
            </>
          ) : (
            [0, 1, 2, 3, 4].map((k) => {
              const a = (k * Math.PI * 2) / 5
              return <circle key={k} cx={x + Math.cos(a) * 6.5} cy={y + Math.sin(a) * 6.5} r="5.2" fill={bloom[0]} />
            })
          )}
          {!rose && <circle cx={x} cy={y} r="3.4" fill={bloom[1]} />}
        </g>
      ))}
    </g>
  )
}

function Vine({ f, bloom }) {
  const spots = [[84, 84], [112, 62], [146, 76], [166, 108], [96, 118], [130, 104], [70, 118], [150, 134]]
  return (
    <g>
      <path d="M70 168 L70 70 M170 168 L170 70 M70 100 H170 M70 134 H170" stroke="#b79a73" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <circle cx="120" cy="108" r="54" fill={f[0]} />
      <circle cx="84" cy="124" r="28" fill={f[0]} />
      <circle cx="160" cy="124" r="30" fill={f[0]} />
      <circle cx="112" cy="84" r="24" fill={f[1]} opacity=".8" />
      {spots.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x - 5} cy={y - 3} r="9" fill={bloom[i % 2]} />
          <circle cx={x + 5} cy={y + 3} r="9" fill={bloom[(i + 1) % 2]} />
          <circle cx={x} cy={y} r="3.2" fill="#fff6c9" />
        </g>
      ))}
    </g>
  )
}

export default function Illustration({ plant, size = 220 }) {
  const { kind, foliage, bloom } = plant
  return (
    <svg width={size} height={size} viewBox="0 0 240 240" role="img" aria-hidden="true">
      {kind === 'tree' && <Tree f={foliage} />}
      {kind === 'palm' && <Palm f={foliage} />}
      {kind === 'flower' && <Flower f={foliage} bloom={bloom} rose={plant.id === '10840'} />}
      {kind === 'vine' && <Vine f={foliage} bloom={bloom} />}
      <Pot />
    </svg>
  )
}
