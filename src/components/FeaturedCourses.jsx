import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { photos } from "../data/photography";

const programs = [
  {
    path: "/honorary-doctorate",
    name: "Honorary Doctorate",
    kicker: "Recognition",
    copy: "For a record of professional accomplishment that an awarding institution is prepared to honour.",
    image: photos.graduation,
    alt: "Graduates in academic dress",
    wash: "bg-[#101D3A]",
  },
  {
    path: "/honorary-professorship",
    name: "Honorary Professorship",
    kicker: "Distinction",
    copy: "Academic recognition for a sustained contribution to a field, outside a conventional faculty appointment.",
    image: photos.lecture,
    alt: "A lecture theatre before a session",
    wash: "bg-[#3D2E8C]",
  },
  {
    path: "/phd",
    name: "Doctor of Philosophy",
    kicker: "Research",
    copy: "Original inquiry, supervised study, and a thesis built around a question you are prepared to live with.",
    image: photos.research,
    alt: "Laboratory glassware and research notes",
    wash: "bg-[#0D5D63]",
  },
  {
    path: "/mba",
    name: "Master of Business Administration",
    kicker: "Leadership",
    copy: "Executive study for people moving from specialist work into broader organisational responsibility.",
    image: photos.seminar,
    alt: "Professionals in a seminar discussion",
    wash: "bg-[#1B3E9C]",
  },
  {
    path: "/dba",
    name: "Doctor of Business Administration",
    kicker: "Practice",
    copy: "An applied doctorate that treats executive experience as the material of research, not a detour from it.",
    image: photos.desk,
    alt: "A working desk with documents and a laptop",
    wash: "bg-[#7A3048]",
  },
];

export default function FeaturedCourses() {
  const navigate = useNavigate();

  return (
    <section id="programs" className="relative bg-[#E7ECF4] py-20 text-[#101D3A] sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-[#4939A8]">Academic programs</p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(2.7rem,5.4vw,5rem)]">
              Choose the work, <span className="serif text-[#4939A8]">not a catalogue.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[#526079]">
            Each pathway has its own page, its own expectations, and a conversation before any application is started.
          </p>
        </div>

        <div className="space-y-6">
          {programs.map((program, index) => (
            <motion.article
              key={program.path}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className={`grid overflow-hidden rounded-[1.8rem] text-white lg:grid-cols-2 ${program.wash} ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <button onClick={() => navigate(program.path)} className="flex flex-col justify-between p-7 text-left sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[#F2D898]">{program.kicker}</span>
                  <span className="font-editorial text-3xl text-white/40">0{index + 1}</span>
                </div>
                <div className="mt-16">
                  <h3 className="display text-[clamp(2.1rem,4vw,3.4rem)]">{program.name}</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">{program.copy}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F2D898]">
                    Read the pathway <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
              <button onClick={() => navigate(program.path)} className="relative min-h-[240px] lg:min-h-[360px]" aria-label={program.name}>
                <img src={program.image} alt={program.alt} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent lg:bg-gradient-to-r" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
