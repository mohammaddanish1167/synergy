import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { photos } from "../data/photography";

const steps = [
  ["01", "Share your record", "Send a short profile: education, work, and the recognition or degree you have in mind.", photos.study],
  ["02", "A human review", "An advisor reads the trajectory before recommending a pathway or a partner institution.", photos.discussion],
  ["03", "A matched route", "You receive a direction that fits the goal, the documents, and the institution’s own rules.", photos.books],
  ["04", "Application support", "Deadlines, paperwork, and decisions are handled with someone who stays on the file.", photos.classroom],
];

export default function ApplicationProcess() {
  const open = () => window.dispatchEvent(new CustomEvent("open-guidance-modal"));

  return (
    <section className="relative overflow-hidden bg-[#0D5D63] py-20 text-[#F7F3EA] sm:py-28">
      <img src={photos.lawn} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-[#0D5D63]/80" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="eyebrow text-[#F2D898]">How an enquiry moves</p>
          <h2 className="display mt-4 text-[clamp(2.7rem,5.5vw,5rem)]">
            Four steps. <span className="serif text-[#E7F6F5]">No theatre.</span>
          </h2>
        </div>

        <div className="mt-12 flex gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {steps.map(([num, title, copy, image], index) => (
            <motion.article
              key={num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="min-w-[260px] flex-1"
            >
              <div className="relative h-40 overflow-hidden rounded-[1.4rem]">
                <img src={image} alt="" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#FBF8F3] px-3 py-1 text-xs font-bold text-[#0D5D63]">{num}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E7F6F5]/80">{copy}</p>
            </motion.article>
          ))}
        </div>

        <button
          onClick={open}
          className="focus-ring mt-10 inline-flex items-center gap-2 rounded-full bg-[#F2D898] px-6 py-3.5 text-sm font-semibold text-[#101D3A] transition hover:-translate-y-0.5"
        >
          Start with a profile <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
