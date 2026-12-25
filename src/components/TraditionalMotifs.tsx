export function LotusEmblem({ className = 'w-8 h-8 text-[#C69749]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 6C28 14 27 22 32 30C37 22 36 14 32 6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M32 30C24 26 19 19 19 12C25 14 29 20 32 30Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M32 30C40 26 45 19 45 12C39 14 35 20 32 30Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M32 30C20 31 11 26 8 19C16 19 24 22 32 30Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M32 30C44 31 53 26 56 19C48 19 40 22 32 30Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="32" cy="34" r="1.5" fill="currentColor" />
      <path d="M12 34H26M38 34H52" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
    </svg>
  );
}

export function TempleBorderStrip({ tone = 'gold' }: { tone?: 'gold' | 'maroon' }) {
  const stroke = tone === 'gold' ? 'rgba(234, 208, 151, 0.55)' : 'rgba(122, 22, 38, 0.28)';
  return (
    <div className="w-full overflow-hidden flex items-center justify-center gap-3 py-1" aria-hidden="true">
      <div className="flex-1 h-px" style={{ backgroundColor: stroke }} />
      <svg viewBox="0 0 80 16" className="w-20 h-4 shrink-0" fill="none">
        <path
          d="M4 8L12 2L20 8L12 14L4 8Z M28 8L40 1L52 8L40 15L28 8Z M60 8L68 2L76 8L68 14L60 8Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <circle cx="40" cy="8" r="2" fill={stroke} />
      </svg>
      <div className="flex-1 h-px" style={{ backgroundColor: stroke }} />
    </div>
  );
}

export function KolamCorner({ className = 'w-12 h-12 text-[#C69749]/45' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path d="M2 2H26M2 2V26" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 8H20C20 14.627 14.627 20 8 20V8Z" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="30" cy="4" r="1.2" fill="currentColor" />
      <circle cx="4" cy="30" r="1.2" fill="currentColor" />
    </svg>
  );
}
