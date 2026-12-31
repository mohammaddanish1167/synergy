import logo from '../../assets/logo.png';

/**
 * Institutional crest lockup.
 * Because logo.png is deep navy with transparent background, we present it on a
 * crisp ivory medallion with a fine gold hairline ring so the heraldic crest reads
 * sharply on both dark midnight navy and light surfaces.
 */
export default function BrandMark({ theme = 'light', size = 'md', showTagline = true }) {
  const sizes = {
    sm: { box: 'h-10 w-10', img: 'h-8 w-8', title: 'text-sm', sub: 'text-[10px]' },
    md: { box: 'h-12 w-12', img: 'h-10 w-10', title: 'text-[15px]', sub: 'text-[10px]' },
    lg: { box: 'h-14 w-14', img: 'h-12 w-12', title: 'text-lg', sub: 'text-[11px]' },
  }[size];

  const isLightText = theme === 'dark';

  return (
    <div className="inline-flex items-center gap-3.5 group">
      <div
        className={`${sizes.box} relative flex shrink-0 items-center justify-center rounded-xl bg-[#F8F7F2] ring-1 ${
          isLightText ? 'ring-[#D9A441]/60 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.5)]' : 'ring-[#101D3A]/12 shadow-sm'
        } transition-transform duration-300 group-hover:scale-[1.03]`}
      >
        <img
          src={logo}
          alt="Synergy Scholars Academia Crest"
          className={`${sizes.img} object-contain`}
        />
      </div>
      <div className="leading-none">
        <span
          className={`font-editorial block font-semibold tracking-tight ${sizes.title} ${
            isLightText ? 'text-[#F8F7F2]' : 'text-[#101D3A]'
          }`}
        >
          Synergy Scholars
        </span>
        {showTagline && (
          <span
            className={`editorial-eyebrow mt-1.5 block ${sizes.sub} ${
              isLightText ? 'text-[#D9A441]' : 'text-[#2455D6]'
            }`}
          >
            Academia
          </span>
        )}
      </div>
    </div>
  );
}
