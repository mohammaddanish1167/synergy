import { motion } from "framer-motion";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { Link } from "react-router-dom";
import { photos } from "../data/photography";

const rise = {
  hidden: { y: "110%" },
  show: (i) => ({ y: 0, transition: { duration: 0.85, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const openGuidance = () => window.dispatchEvent(new CustomEvent("open-guidance-modal"));

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#071422] text-white">
      <img
        src={photos.campus}
        alt="Stone university buildings and a campus courtyard"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,#071422_0%,rgba(7,20,34,0.88)_38%,rgba(7,20,34,0.42)_68%,rgba(16,29,58,0.25)_100%)]" />
      <div className="texture-meridian pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-[#2455D6]/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#873B59]/30 blur-3xl" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1440px] items-end gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-10 lg:pb-20 lg:pt-36">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-6 text-[#F2D898]"
          >
            International academic pathways
          </motion.p>
          <h1 className="display max-w-4xl text-[clamp(3.1rem,7.4vw,7.1rem)] text-white">
            {["A more considered", "route to a"].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span className="block" custom={i} variants={rise} initial="hidden" animate="show">
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <motion.span className="serif block text-[#F2D898]" custom={2} variants={rise} initial="hidden" animate="show">
                distinguished degree.
              </motion.span>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Synergy Scholars Academia introduces experienced professionals to doctoral research, executive study, and honorary recognition through partner universities abroad.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#F7F3EA] px-6 py-3.5 text-sm font-semibold text-[#101D3A] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Begin a conversation <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={openGuidance}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#F2D898] hover:text-[#F2D898]"
            >
              Request guidance
            </button>
          </div>
        </div>

        <div className="relative hidden min-h-[460px] lg:block">
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="absolute right-0 top-6 h-[280px] w-[78%] overflow-hidden rounded-[2rem] shadow-institutional-lg"
          >
            <img src={photos.library} alt="Readers in a grand library" className="h-full w-full object-cover" />
          </motion.figure>
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-6 left-0 h-[230px] w-[58%] overflow-hidden rounded-[1.7rem] border-4 border-[#F7F3EA]/80 shadow-institutional-lg"
          >
            <img src={photos.collaborate} alt="Students working together around a table" className="h-full w-full object-cover" />
          </motion.figure>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-24 right-4 max-w-[210px] rounded-2xl bg-[#FBF8F3] p-4 text-[#101D3A] shadow-institutional"
          >
            <p className="eyebrow text-[#873B59]">Pathways</p>
            <p className="mt-2 font-display text-lg leading-tight">PhD · MBA · DBA · Honorary awards</p>
          </motion.div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-[#101D3A]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 text-sm text-white/70 sm:px-8 lg:px-10">
          <p>London · Sheridan, Wyoming · Partner universities in multiple jurisdictions</p>
          <a href="#programs" className="inline-flex items-center gap-2 font-semibold text-[#F2D898]">
            View programs <ArrowDownRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="overflow-hidden bg-[#7A3048] py-3 text-[#FBF8F3]">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-10">
              {["Honorary Doctorate", "Honorary Professorship", "Research PhD", "Executive MBA", "Doctor of Business Administration", "Partner universities"].map((item) => (
                <span key={`${copy}-${item}`}>{item} ·</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
