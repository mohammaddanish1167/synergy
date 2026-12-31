import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { AstrolabeCrest } from './AcademicMotifs';

const THEMES = {
  navy: {
    bg: 'linear-gradient(135deg, #0A1326 0%, #101D3A 55%, #2455D6 100%)',
    accent: '#D9A441',
    orb: 'rgba(54, 123, 255, 0.25)',
    secondary: '#367BFF',
  },
  burgundy: {
    bg: 'linear-gradient(135deg, #1E1325 0%, #4E1F39 52%, #873B59 100%)',
    accent: '#F2D898',
    orb: 'rgba(240, 120, 101, 0.22)',
    secondary: '#F2A45B',
  },
  indigo: {
    bg: 'linear-gradient(135deg, #101633 0%, #2C216B 52%, #4939A8 100%)',
    accent: '#DCD6FF',
    orb: 'rgba(118, 85, 200, 0.28)',
    secondary: '#7655C8',
  },
  teal: {
    bg: 'linear-gradient(135deg, #09262E 0%, #0D5D63 55%, #159D9A 100%)',
    accent: '#F2D898',
    orb: 'rgba(22, 134, 106, 0.24)',
    secondary: '#7CE4DF',
  },
  emerald: {
    bg: 'linear-gradient(135deg, #0A2521 0%, #115648 55%, #16866A 100%)',
    accent: '#F2D898',
    orb: 'rgba(21, 157, 154, 0.25)',
    secondary: '#7FE3C2',
  },
  royal: {
    bg: 'linear-gradient(135deg, #101D3A 0%, #1B3E9C 52%, #2455D6 100%)',
    accent: '#F2D898',
    orb: 'rgba(54, 123, 255, 0.3)',
    secondary: '#9AC0FF',
  },
  purple: {
    bg: 'linear-gradient(135deg, #141432 0%, #3F2B7A 55%, #7655C8 100%)',
    accent: '#F2D898',
    orb: 'rgba(220, 214, 255, 0.22)',
    secondary: '#DCD6FF',
  },
};

export default function PageHero({
  eyebrow,
  title,
  titleAccent,
  description,
  theme = 'navy',
  backTo = '/',
  backLabel = 'Back to Home',
  actions,
  rightContent,
  stats,
  image,
  imageAlt = '',
}) {
  const palette = THEMES[theme] || THEMES.navy;

  return (
    <section
      className="texture-grain relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-20"
      style={{ background: palette.bg }}
    >
      <div className="texture-meridian pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-[90px]"
        style={{ backgroundColor: palette.orb }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full opacity-20 blur-[90px]"
        style={{ backgroundColor: palette.accent }}
      />
      <AstrolabeCrest
        className="absolute -right-24 bottom-0 h-[360px] w-[360px] opacity-35 lg:right-8 lg:h-[420px] lg:w-[420px]"
        stroke={palette.accent}
        secondaryStroke={palette.secondary}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {backTo && (
          <Link
            to={backTo}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm transition hover:border-white/35 hover:bg-white/15"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </Link>
        )}

        <div
          className={`grid items-center gap-10 lg:gap-14 ${
            rightContent || image ? 'lg:grid-cols-[1.15fr_0.85fr]' : 'max-w-4xl'
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {eyebrow && (
              <div
                className="editorial-eyebrow mb-5 inline-flex items-center gap-3"
                style={{ color: palette.accent }}
              >
                <span className="h-px w-8" style={{ backgroundColor: palette.accent }} />
                {eyebrow}
              </div>
            )}
            <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
              {title}
              {titleAccent && (
                <span
                  className="font-editorial ml-2 font-medium italic sm:ml-3"
                  style={{ color: palette.accent }}
                >
                  {titleAccent}
                </span>
              )}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                {description}
              </p>
            )}
            {actions && <div className="mt-8 flex flex-wrap gap-3.5">{actions}</div>}
          </motion.div>

          {rightContent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              {rightContent}
            </motion.div>
          ) : image ? (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <img src={image} alt={imageAlt} className="aspect-[4/3] w-full object-cover" />
              </div>
            </motion.div>
          ) : null}
        </div>

        {stats && stats.length > 0 && (
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#0A1326]/55 px-6 py-5 backdrop-blur-md">
                <div
                  className="font-display text-2xl font-bold sm:text-3xl"
                  style={{ color: palette.accent }}
                >
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-white/70">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
