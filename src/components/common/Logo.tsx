import type { QuadrantKey } from '../../types';

// Each symbol changes the same circular form to distinguish the four decisions.
export function PrioritySymbol({ area }: { area: QuadrantKey }) {
  // The rotated outer ellipses reach almost 21 units from the center, including their stroke.
  return (
    <svg
      className="symbol"
      data-area={area}
      viewBox={area === 'delegate' ? '-22 -22 44 44' : '-20 -20 40 40'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {area === 'doFirst' &&
        Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M0 -5.8 L0 -18.5" strokeWidth="2.1" transform={`rotate(${i * 15})`} />
        ))}
      {area === 'schedule' &&
        Array.from({ length: 6 }, (_, i) => <circle key={i} cx="0" cy={i * 2.7} r={18 - i * 2.7} />)}
      {area === 'delegate' &&
        Array.from({ length: 6 }, (_, i) => (
          <ellipse key={i} cx="0" cy={i * 4 - 10} rx="17" ry="6.8" transform="rotate(-35)" />
        ))}
      {area === 'eliminate' &&
        Array.from({ length: 7 }, (_, i) => (
          <ellipse key={i} rx="6.6" ry="18" transform={`rotate(${(i * 180) / 7})`} />
        ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="wordmark">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            fill="currentColor"
            transform={`rotate(${angle} 16 16)`}
            d="M15 15C5 15 1 11 1 1C11 1 15 5 15 15Z"
          />
        ))}
      </svg>
      dcyde
    </span>
  );
}
