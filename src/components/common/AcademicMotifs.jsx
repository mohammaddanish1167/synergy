/**
 * Bespoke Academic SVG Motifs — architectural astrolabe, meridian lines,
 * laurel-inspired geometric dividers, and section wave transitions.
 * Strictly subtle, refined, and institutional.
 */

export function AstrolabeCrest({ className = '', stroke = '#D9A441', secondaryStroke = '#367BFF' }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="180" cy="180" r="168" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.35" strokeDasharray="3 6" />
      <circle cx="180" cy="180" r="142" stroke={secondaryStroke} strokeWidth="0.8" strokeOpacity="0.28" />
      <circle cx="180" cy="180" r="108" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.3" />
      <ellipse cx="180" cy="180" rx="142" ry="58" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.25" transform="rotate(-24 180 180)" />
      <ellipse cx="180" cy="180" rx="142" ry="58" stroke={secondaryStroke} strokeWidth="0.6" strokeOpacity="0.22" transform="rotate(36 180 180)" />
      <line x1="180" y1="8" x2="180" y2="352" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.2" />
      <line x1="8" y1="180" x2="352" y2="180" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.2" />
      <circle cx="180" cy="38" r="3" fill={stroke} fillOpacity="0.75" />
      <circle cx="322" cy="180" r="2.5" fill={secondaryStroke} fillOpacity="0.8" />
      <circle cx="72" cy="180" r="2.5" fill={stroke} fillOpacity="0.65" />
      <circle cx="180" cy="288" r="2" fill="#159D9A" fillOpacity="0.8" />
      {/* Center compass star */}
      <path
        d="M180 156 L186 174 L204 180 L186 186 L180 204 L174 186 L156 180 L174 174 Z"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.55"
        fill={stroke}
        fillOpacity="0.08"
      />
    </svg>
  );
}

export function CrestRule({ label, color = '#D9A441', textClass = 'text-[#101D3A]/60' }) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${color}55)` }} />
      <span className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: color }} />
        {label && <span className={`editorial-eyebrow ${textClass}`}>{label}</span>}
        <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: color }} />
      </span>
      <span className="h-px flex-1" style={{ background: `linear-gradient(270deg, transparent, ${color}55)` }} />
    </div>
  );
}

export function ArchitecturalArch({ fill = '#F8F7F2', bg = 'transparent', className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} style={{ backgroundColor: bg }}>
      <svg viewBox="0 0 1440 56" fill="none" preserveAspectRatio="none" className="block h-10 w-full md:h-14">
        <path d="M0 56 L0 28 Q720 -24 1440 28 L1440 56 Z" fill={fill} />
      </svg>
    </div>
  );
}

export function GeometricStepDivider({ from = '#101D3A', to = '#F8F7F2', accent = '#D9A441' }) {
  return (
    <div className="relative h-10 w-full overflow-hidden" style={{ backgroundColor: from }} aria-hidden="true">
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <polygon points="0,40 1440,6 1440,40" fill={to} />
        <line x1="0" y1="39.5" x2="1440" y2="5.5" stroke={accent} strokeWidth="1.5" strokeOpacity="0.65" />
      </svg>
    </div>
  );
}
