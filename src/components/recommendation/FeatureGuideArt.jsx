const sky = '#d9f3e6'
const soil = '#e8c9a2'
const soilDeep = '#c49668'
const leaf = '#2f7d52'
const leafDeep = '#1d5c3c'
const leafLight = '#b7e4c8'

function Scene({ label, className, children }) {
  return (
    <svg viewBox="0 0 640 280" role="img" aria-label={label} className={className}>
      <rect width="640" height="280" fill={sky} />
      {children}
    </svg>
  )
}

function Ground() {
  return (
    <>
      <path d="M0 176c48-16 72 12 120 0s72-16 120 0 72 16 120 0 72-16 120 0 72 12 160 0v16H0z" fill="#f3d7b4" />
      <rect y="184" width="640" height="96" fill={soil} />
      <rect y="228" width="640" height="52" fill={soilDeep} />
    </>
  )
}

function LeafyPlant({ x, scale = 1 }) {
  return (
    <g transform={`translate(${x} 176) scale(${scale})`}>
      <path d="M0 8c8 18 8 46 0 78" stroke="#8a6244" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="-28" cy="-6" rx="26" ry="14" fill={leaf} transform="rotate(-28 -28 -6)" />
      <ellipse cx="30" cy="-2" rx="28" ry="14" fill={leafDeep} transform="rotate(24 30 -2)" />
      <ellipse cx="-18" cy="-34" rx="24" ry="13" fill={leafLight} transform="rotate(-18 -18 -34)" />
      <ellipse cx="16" cy="-38" rx="22" ry="12" fill={leaf} transform="rotate(16 16 -38)" />
      <ellipse cx="0" cy="-62" rx="18" ry="22" fill={leafDeep} />
    </g>
  )
}

function Granules({ color, points }) {
  return points.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={color} />)
}

export default function FeatureGuideArt({ featureKey, className = 'h-48 w-full' }) {
  if (featureKey === 'N') {
    return (
      <Scene className={className} label="Leafy plant growing from soil that holds nitrogen">
        <Ground />
        <LeafyPlant x="250" scale="1.15" />
        <LeafyPlant x="390" scale="0.86" />
        <Granules color="#7dcea0" points={[[180, 210], [210, 236], [150, 248], [250, 220], [430, 214], [470, 240], [520, 252]]} />
      </Scene>
    )
  }

  if (featureKey === 'P') {
    return (
      <Scene className={className} label="Plant with a wide root system in phosphorus-rich soil">
        <Ground />
        <LeafyPlant x="320" />
        <path d="M320 184c-20 24-70 28-110 46M320 190c8 30 20 48 18 70M320 186c28 22 74 30 112 42" stroke="#a87448" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M230 220c-16 10-28 8-40 16M250 236c-12 12-8 20-22 24M410 214c18 8 30 6 44 16" stroke="#c49668" strokeWidth="3" fill="none" strokeLinecap="round" />
        <Granules color="#e0a15a" points={[[200, 236], [246, 252], [360, 246], [430, 230], [470, 254]]} />
      </Scene>
    )
  }

  if (featureKey === 'K') {
    return (
      <Scene className={className} label="Sturdy plant standing in soil that holds potassium">
        <Ground />
        <g transform="translate(320 176)">
          <path d="M0 0v86" stroke="#6d4c34" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="-34" cy="-8" rx="30" ry="16" fill={leafDeep} transform="rotate(-20 -34 -8)" />
          <ellipse cx="36" cy="-4" rx="30" ry="16" fill={leaf} transform="rotate(18 36 -4)" />
          <ellipse cx="0" cy="-46" rx="22" ry="26" fill={leafDeep} />
          <ellipse cx="-16" cy="-28" rx="16" ry="10" fill={leafLight} transform="rotate(-30 -16 -28)" />
        </g>
        <Granules color="#c9a0d4" points={[[190, 214], [230, 242], [400, 220], [450, 246], [500, 228]]} />
      </Scene>
    )
  }

  if (featureKey === 'ph') {
    return (
      <Scene className={className} label="Soil pH scale from acidic, through neutral, to alkaline">
        <Ground />
        <LeafyPlant x="120" scale="0.7" />
        <rect x="210" y="96" width="360" height="28" rx="14" fill="#f7f3ea" />
        <rect x="214" y="100" width="116" height="20" rx="10" fill="#e0b15a" />
        <rect x="330" y="100" width="116" height="20" fill={leafLight} />
        <rect x="446" y="100" width="120" height="20" rx="10" fill="#8eb8d8" />
        <circle cx="388" cy="110" r="16" fill="#fff" stroke={leafDeep} strokeWidth="4" />
      </Scene>
    )
  }

  if (featureKey === 'temperature') {
    return (
      <Scene className={className} label="Sun over a field beside a thermometer">
        <circle cx="120" cy="78" r="36" fill="#f0d078" />
        <circle cx="120" cy="78" r="24" fill="#f7e7a8" />
        <Ground />
        <LeafyPlant x="250" scale="0.9" />
        <LeafyPlant x="340" scale="0.75" />
        <g transform="translate(470 70)">
          <rect x="18" y="8" width="22" height="120" rx="11" fill="#fff" stroke={leafDeep} strokeWidth="4" />
          <circle cx="29" cy="128" r="18" fill="#e07a5f" />
          <rect x="24" y="70" width="10" height="52" rx="5" fill="#e07a5f" />
        </g>
      </Scene>
    )
  }

  if (featureKey === 'humidity') {
    return (
      <Scene className={className} label="Moist air and water droplets around a leaf">
        <path d="M0 150c80-30 120 20 200 0s120-24 200 0 140 20 240 0v130H0z" fill="#eef8f3" opacity="0.9" />
        <Ground />
        <g transform="translate(300 150) rotate(-18)">
          <ellipse cx="0" cy="0" rx="90" ry="36" fill={leaf} />
          <path d="M-70 0h140" stroke={leafDeep} strokeWidth="3" />
          <circle cx="-30" cy="-8" r="7" fill="#d7f3ea" />
          <circle cx="10" cy="8" r="9" fill="#c5ebdf" />
          <circle cx="48" cy="-6" r="6" fill="#e7f7f1" />
        </g>
        <circle cx="160" cy="70" r="8" fill="#b7ddd0" />
        <circle cx="480" cy="54" r="6" fill="#c5ebdf" />
        <circle cx="210" cy="48" r="5" fill="#d7f3ea" />
      </Scene>
    )
  }

  return (
    <Scene className={className} label="Rain falling from a cloud onto a field, collected in a rain gauge">
      <ellipse cx="180" cy="62" rx="54" ry="28" fill="#f7f3ea" />
      <ellipse cx="230" cy="70" rx="46" ry="24" fill="#e7f6ee" />
      <ellipse cx="140" cy="74" rx="36" ry="20" fill="#eef8f3" />
      {[150, 190, 230, 270].map((x) => (
        <path key={x} d={`M${x} 100v28`} stroke="#7eb0c8" strokeWidth="3" strokeLinecap="round" />
      ))}
      <Ground />
      <LeafyPlant x="360" scale="0.85" />
      <g transform="translate(470 120)">
        <path d="M18 20h28l-6 90a16 16 0 0 1-16 0z" fill="#e7f4fb" stroke="#7eb0c8" strokeWidth="4" />
        <rect x="24" y="70" width="16" height="28" fill="#9ec8dc" />
      </g>
    </Scene>
  )
}
