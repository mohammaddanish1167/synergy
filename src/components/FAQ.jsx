import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { photos } from "../data/photography";

export default function FAQ({ faqs = [] }) {
  const [open, setOpen] = useState(0);
  const items = faqs.length
    ? faqs
    : [
        { question: "What services do you provide?", answer: "Academic consulting, program selection, application support, visa guidance, executive career mentorship and doctoral consulting." },
        { question: "How do I know which pathway fits me?", answer: "Your advisor reviews your profile, goals, experience and desired outcome, then recommends the strongest academic route." },
      ];

  return (
    <section className="relative overflow-hidden bg-[#F4EFE4] py-20 sm:py-28">
      <img src={photos.hall} alt="" className="pointer-events-none absolute right-0 top-0 h-72 w-full object-cover opacity-25 sm:w-1/2" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-full bg-gradient-to-b from-transparent to-[#F4EFE4] sm:w-1/2 sm:bg-gradient-to-l" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:px-10">
        <div>
          <p className="eyebrow text-[#7A3048]">Questions</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.5rem)] text-[#101D3A]">
            Asked plainly. <span className="serif text-[#7A3048]">Answered the same way.</span>
          </h2>
          <p className="mt-5 max-w-sm text-[#526079]">
            If your situation is more particular than a list, write to the desk. The useful answer is usually specific.
          </p>
          <Link to="/contact" className="mt-6 inline-flex rounded-full bg-[#101D3A] px-5 py-3 text-sm font-semibold text-white">
            Write to the institute
          </Link>
        </div>
        <div>
          {items.map((item, index) => {
            const question = item.question || item[0];
            const answer = item.answer || item[1];
            const isOpen = open === index;
            return (
              <div key={question} className="border-t border-[#101D3A]/15">
                <button
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-xl text-[#101D3A] sm:text-2xl">{question}</span>
                  <span className="mt-1 text-[#2455D6]">{isOpen ? <Minus /> : <Plus />}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-6 leading-relaxed text-[#526079]">{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
