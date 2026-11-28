export default function FieldScene({ className = '' }) {
  return (
    <svg viewBox="0 0 460 300" className={className} aria-hidden="true">
      <rect width="460" height="300" rx="28" fill="#143528" />
      <circle cx="360" cy="64" r="28" fill="#E6C15A" />
      <circle cx="360" cy="64" r="46" fill="#E6C15A" opacity="0.16" />
      <path d="M0 214c70-36 120-28 180-8s110 8 160-16 90-18 120 6v104H0Z" fill="#1B4332" />
      <path d="M0 236c80-20 140-8 210 6 74 14 120-8 170-20 28-6 58-4 80 8v70H0Z" fill="#2D6A4F" />
      <path d="M0 262c90-8 150 6 230 8 70 2 110-16 160-10 24 2 48 8 70 14v26H0Z" fill="#C6A56A" />
      <g fill="#D8F3DC">
        <path d="M78 250c2-46 18-70 8-98-2 30-14 52-16 98z" />
        <path d="M92 246c18-28 34-24 28-62-8 24-20 40-36 62z" />
        <path d="M148 254c0-52 14-86 6-118-2 36-12 64-14 118z" />
        <path d="M164 248c16-30 36-22 26-70-10 28-22 44-34 70z" />
        <path d="M214 252c2-40 16-62 8-90-4 28-12 48-16 90z" />
        <path d="M248 250c0-58 20-92 10-128-4 40-16 70-18 128z" />
        <path d="M266 246c20-34 40-26 30-78-12 32-26 50-40 78z" />
        <path d="M318 252c2-36 14-54 6-82-2 26-10 42-14 82z" />
      </g>
      <g fill="#95D5B2">
        <ellipse cx="86" cy="146" rx="7" ry="14" />
        <ellipse cx="154" cy="128" rx="8" ry="16" />
        <ellipse cx="258" cy="116" rx="8" ry="18" />
      </g>
      <rect x="34" y="34" width="132" height="58" rx="16" fill="#F6F1E7" />
      <text x="50" y="58" fill="#1B4332" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="600">
        N · P · K
      </text>
      <text x="50" y="76" fill="#5E564B" fontFamily="Outfit, sans-serif" fontSize="11">
        pH · weather
      </text>
    </svg>
  )
}
