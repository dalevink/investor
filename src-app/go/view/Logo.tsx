// trail: 2026-12-13 - Burst logo (design 7 from /playground/logo-options), viewBox cropped to the lockup
// Wordmark is live text in a system font stack; outline it before print or brand use.
// trail: 2026-12-13 - mode="night": night-mode version for dark backgrounds (hero banner)
export function Logo({ class: className, mode = 'day' }: { class?: string; mode?: 'day' | 'night' }) {
  const ink = mode === 'night' ? '#FFFFFF' : '#0B1020';
  const bars = mode === 'night' ? '#3D63FF' : '#1F3FE0';
  const accent = mode === 'night' ? '#8FA6FF' : '#1F3FE0';
  const font = "Inter, 'SF Pro Display', -apple-system, 'Helvetica Neue', Arial, sans-serif";
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="74 16 332 90" class={className} role="img" aria-label="Investor">
      <g transform="translate(54 0)">
        <g fill={bars}>
          <rect x="26" y="22" width="16" height="78" />
          <rect x="26" y="84" width="78" height="16" />
          <rect x="34" y="84" width="82" height="16" transform="rotate(-45 34 92)" />
          <rect x="26" y="84" width="16" height="16" fill={ink} />
        </g>
        <text x="128" y="72" font-family={font} font-size="60" font-weight="800" letter-spacing="-1.6" fill={ink} textLength="216" lengthAdjust="spacing">
          Investor
        </text>
        <text x="130" y="94" font-family={font} font-size="9.5" font-weight="700" letter-spacing="2.4" fill={accent} textLength="212" lengthAdjust="spacing">
          PORTFOLIO · WEALTH · GROWTH
        </text>
      </g>
    </svg>
  );
}
