export function CoatOfArms({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" role="img" aria-label="Armoiries de la République Démocratique du Congo">
      <circle cx="40" cy="40" r="38" fill="#0B1F73" />
      <circle cx="40" cy="40" r="34" fill="#F4E7C3" />
      <path d="M40 18c8 0 14 8 14 16 0 6-3 10-7 14l-7 10-7-10c-4-4-7-8-7-14 0-8 6-16 14-16z" fill="#C4A574" />
      <circle cx="40" cy="32" r="7" fill="#8B5A2B" />
      <path d="M18 42 L28 36 L26 50 Z" fill="#4B5563" />
      <path d="M62 42 L52 36 L54 50 Z" fill="#D4AF37" />
      <path d="M28 58h24l-4 8H32z" fill="#0B1F73" />
      <text x="40" y="72" textAnchor="middle" fontSize="5.2" fill="#0B1F73" fontFamily="IBM Plex Sans, sans-serif">
        JUSTICE PAIX TRAVAIL
      </text>
    </svg>
  );
}
