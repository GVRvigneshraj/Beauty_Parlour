import { useId } from 'react';

interface LogoProps {
  className?: string;
}

interface WhatsAppLogoProps extends LogoProps {
  /** 'brand' renders the official WhatsApp green bubble; 'inverse' renders a white bubble for green buttons. */
  variant?: 'brand' | 'inverse';
}

export function WhatsAppLogo({ className = 'w-5 h-5', variant = 'brand' }: WhatsAppLogoProps) {
  const bubbleFill = variant === 'inverse' ? '#FFFFFF' : '#25D366';
  const handsetFill = variant === 'inverse' ? '#1F6A43' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Official WhatsApp speech-bubble silhouette */}
      <path
        d="M16.01 3C8.84 3 3.02 8.81 3.02 15.98c0 2.29.6 4.52 1.74 6.49L3 29l6.71-1.76a12.94 12.94 0 0 0 6.29 1.61h.01c7.17 0 12.99-5.82 12.99-12.99C29 8.81 23.18 3 16.01 3Z"
        fill={bubbleFill}
      />
      {variant === 'brand' && (
        <path
          d="M16.01 4.65c6.26 0 11.34 5.08 11.34 11.33 0 6.26-5.08 11.34-11.34 11.34h-.01a11.3 11.3 0 0 1-5.76-1.58l-.41-.24-4.29 1.12 1.14-4.18-.27-.43a11.29 11.29 0 0 1-1.74-6.03c0-6.25 5.08-11.33 11.34-11.33Z"
          stroke="#FFFFFF"
          strokeWidth="1.25"
          strokeOpacity="0.9"
        />
      )}
      {/* Classic phone handset glyph */}
      <path
        d="M12.66 10.22c-.25-.55-.51-.56-.75-.57l-.64-.01c-.22 0-.58.08-.89.42-.31.33-1.17 1.14-1.17 2.78 0 1.64 1.2 3.22 1.36 3.44.17.22 2.31 3.7 5.71 5.04 2.82 1.11 3.4.89 4.01.83.61-.06 1.98-.81 2.26-1.59.28-.78.28-1.45.2-1.59-.08-.14-.31-.22-.64-.39-.33-.17-1.98-.98-2.29-1.09-.31-.11-.53-.17-.75.17-.22.33-.86 1.09-1.06 1.31-.19.22-.39.25-.72.08-.33-.17-1.41-.52-2.69-1.66-1-.89-1.67-1.99-1.87-2.32-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.2.22-.33.33-.56.11-.22.06-.42-.03-.58-.08-.17-.73-1.82-1.03-2.48Z"
        fill={handsetFill}
      />
    </svg>
  );
}

export function InstagramLogo({ className = 'w-5 h-5' }: LogoProps) {
  const uid = useId().replace(/:/g, '');
  const warmId = `ig-warm-${uid}`;
  const coolId = `ig-cool-${uid}`;

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient
          id={warmId}
          cx="0.3"
          cy="1.07"
          r="1.35"
          fx="0.3"
          fy="1.07"
        >
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="8%" stopColor="#FDF497" />
          <stop offset="42%" stopColor="#FD5949" />
          <stop offset="72%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </radialGradient>
        <radialGradient
          id={coolId}
          cx="0.1"
          cy="0.02"
          r="0.72"
        >
          <stop offset="0%" stopColor="#4168C9" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#4168C9" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Rounded-square official Instagram badge */}
      <rect x="2" y="2" width="28" height="28" rx="7.5" fill={`url(#${warmId})`} />
      <rect x="2" y="2" width="28" height="28" rx="7.5" fill={`url(#${coolId})`} />
      {/* Camera frame */}
      <rect
        x="7.5"
        y="7.5"
        width="17"
        height="17"
        rx="5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
      />
      {/* Lens ring */}
      <circle cx="16" cy="16" r="4.15" stroke="#FFFFFF" strokeWidth="2.1" />
      {/* Flash dot */}
      <circle cx="20.9" cy="11.1" r="1.25" fill="#FFFFFF" />
    </svg>
  );
}
