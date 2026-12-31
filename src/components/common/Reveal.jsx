import { motion } from 'framer-motion';

export function Reveal({
  children,
  delay = 0,
  y = 24,
  x = 0,
  duration = 0.65,
  className = '',
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, color = 'gold', className = '' }) {
  const styles = {
    gold: 'text-[#D9A441] before:bg-[#D9A441]',
    goldLight: 'text-[#F2D898] before:bg-[#F2D898]',
    royal: 'text-[#2455D6] before:bg-[#2455D6]',
    indigo: 'text-[#4939A8] before:bg-[#4939A8]',
    burgundy: 'text-[#873B59] before:bg-[#873B59]',
    teal: 'text-[#0E7D7A] before:bg-[#159D9A]',
    tealLight: 'text-[#6FE0DC] before:bg-[#159D9A]',
    emerald: 'text-[#16866A] before:bg-[#16866A]',
    coral: 'text-[#D95B48] before:bg-[#F07865]',
    purple: 'text-[#7655C8] before:bg-[#7655C8]',
    lavender: 'text-[#DCD6FF] before:bg-[#DCD6FF]',
    white: 'text-white/90 before:bg-white/60',
  };
  return (
    <span
      className={`editorial-eyebrow inline-flex items-center gap-3 before:inline-block before:h-px before:w-8 ${
        styles[color] || styles.gold
      } ${className}`}
    >
      {children}
    </span>
  );
}
