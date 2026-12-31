import { motion } from "framer-motion";
import { photos } from "../data/photography";

const reasons = [
  ["01", "Guidance before paperwork", "The first conversation is about fit. A pathway is suggested only when the profile and the institution can meet."],
  ["02", "Programs with different jobs", "Research doctorates, executive degrees, and honorary awards are not treated as variations of the same product."],
  ["03", "An international desk", "Advisors work with applicants across time zones, and with institutions that sit in more than one jurisdiction."],
  ["04", "A file that stays human", "You are not handed a portal and left there. Documents, questions, and timing stay with a named point of contact."],
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#FBF8F3] text-[#101D3A]">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <div className="relative min-h-[420px]">
          <img
            src={photos.collaborate}
            alt="A small group in discussion around laptops"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101D3A] via-[#101D3A]/25 to-transparent" />
          <blockquote className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
            <p className="font-editorial text-3xl leading-snug text-white sm:text-4xl">
              “The credential should be the consequence of the work, not a substitute for it.”
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.18em] text-[#F2D898]">Synergy Scholars Academia</p>
          </blockquote>
        </div>

        <div className="px-5 py-16 sm:px-10 lg:py-20">
          <p className="eyebrow text-[#873B59]">Why scholars stay</p>
          <h2 className="display mt-4 text-[clamp(2.5rem,4vw,4rem)]">
            Counsel with a <span className="serif text-[#2455D6]">point of view.</span>
          </h2>
          <ol className="mt-10">
            {reasons.map(([num, title, copy], index) => (
              <motion.li
                key={num}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="grid grid-cols-[auto_1fr] gap-4 border-t border-[#101D3A]/10 py-5"
              >
                <span className="font-editorial text-2xl text-[#D9A441]">{num}</span>
                <div>
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526079]">{copy}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
