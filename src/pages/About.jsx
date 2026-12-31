import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { photos } from "../data/photography";

const values = [
  ["Quality of fit", "A recommendation is only useful if the person, the program, and the awarding institution can actually meet."],
  ["Mentorship", "Advisors stay with the file: from the first reading of a profile through documents and decisions."],
  ["International range", "Pathways run through partner universities that operate beyond a single campus or a single country."],
  ["Career context", "Most applicants are already at work. Programs are discussed against that life, not against a full-time student ideal."],
];

function About() {
  return (
    <div className="bg-[#F7F3EA] text-[#101D3A]">
      <section className="relative min-h-[78svh] overflow-hidden">
        <img src={photos.hall} alt="The interior of a university hall" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,34,0.35),rgba(7,20,34,0.78))]" />
        <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-end px-5 pb-16 pt-36 sm:px-8 lg:px-10">
          <p className="eyebrow text-[#F2D898]">About the institute</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(3rem,7vw,6.4rem)] text-white">
            An advisory desk for <span className="serif text-[#F2D898]">serious academic moves.</span>
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-10">
        <div>
          <p className="editorial-dropcap text-lg leading-relaxed text-[#3c4a63]">
            Synergy Scholars Academia exists to connect experienced professionals with international academic pathways: research doctorates, executive degrees, and honorary recognition awarded by partner universities. The work is advisory. We read a career, explain the routes that are actually open, and stay present while an application is prepared.
          </p>
          <p className="mt-6 text-base leading-relaxed text-[#526079]">
            The institute keeps studios in London and Sheridan, Wyoming, and works with applicants who are rarely in the same city as the university they hope to join. That distance is the point of the service.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#programs" className="inline-flex items-center gap-2 rounded-full bg-[#101D3A] px-5 py-3 text-sm font-semibold text-white">
              See the pathways <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-guidance-modal"))}
              className="rounded-full border border-[#101D3A]/20 px-5 py-3 text-sm font-semibold"
            >
              Schedule a consultation
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img src={photos.library} alt="Library stacks" className="h-56 w-full rounded-[1.4rem] object-cover sm:h-72" />
          <img src={photos.study} alt="A student writing at a desk" className="mt-8 h-56 w-full rounded-[1.4rem] object-cover sm:h-72" />
          <img src={photos.classroom} alt="A modern classroom" className="col-span-2 h-48 w-full rounded-[1.4rem] object-cover" />
        </div>
      </section>

      <section className="bg-[#101D3A] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-[#7CE4DF]">How we judge our own work</p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.5rem,4.5vw,4.2rem)]">
            Four commitments, <span className="serif text-[#F2D898]">none of them a slogan.</span>
          </h2>
          <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-2">
            {values.map(([title, copy], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#101D3A] p-7 sm:p-9"
              >
                <h3 className="font-display text-2xl">{title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
        <div>
          <p className="eyebrow text-[#0D5D63]">Where to find us</p>
          <h2 className="display mt-4 text-[clamp(2.4rem,4vw,3.6rem)]">Two addresses. One desk.</h2>
          <p className="mt-4 text-[#526079]">Write to either studio. The same advisory team reads the enquiry.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="overflow-hidden rounded-[1.6rem] bg-white shadow-institutional">
            <img src={photos.architecture} alt="Collegiate stone architecture" className="h-40 w-full object-cover" />
            <div className="p-6">
              <h3 className="font-display text-xl">London</h3>
              <p className="mt-2 text-sm text-[#526079]">124 City Road, London EC1V 2NX</p>
            </div>
          </article>
          <article className="overflow-hidden rounded-[1.6rem] bg-white shadow-institutional">
            <img src={photos.lawn} alt="A campus green" className="h-40 w-full object-cover" />
            <div className="p-6">
              <h3 className="font-display text-xl">Sheridan, Wyoming</h3>
              <p className="mt-2 text-sm text-[#526079]">30 N Gould St, Sheridan, WY 82801</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

export default About;
