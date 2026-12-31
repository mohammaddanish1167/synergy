import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Kennedy from "../assets/kennedy-university-logo.jpg";
import AMU from "../assets/amu-logo.jpg";
import Baptist from "../assets/baptlist.png";
import Central from "../assets/central-global-university-logo.webp";
import Euro from "../assets/euro-asian-university-logo.png";
import { photos } from "../data/photography";

const partners = [
  ["Kennedy University", "/kennedy-university", Kennedy, "Private higher education, with a published institutional profile."],
  ["American Management University", "/american-management-university", AMU, "Management-focused study for working professionals."],
  ["Kennedy Baptist University", "/kennedy-baptist-university", Baptist, "A partner institution within the wider Kennedy network."],
  ["Central Global University", "/central-global-university", Central, "International programs reached through Synergy Scholars."],
  ["Euro-Asian University", "/euro-asian-university", Euro, "A cross-regional academic partnership."],
];

export default function PartnerOrbit() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 text-[#101D3A] sm:py-28">
      <div className="pointer-events-none absolute -right-16 top-10 font-editorial text-[12rem] leading-none text-[#101D3A]/[0.04]">
        Atlas
      </div>
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-[#0D5D63]">Partner institutions</p>
          <h2 className="display mt-4 text-[clamp(2.7rem,5vw,4.6rem)]">
            A small network, <span className="serif text-[#873B59]">chosen with care.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#526079]">
            Five universities. Separate jurisdictions. Synergy Scholars Academia is the introduction, the guidance, and the application support between you and the institution.
          </p>
          <figure className="mt-8 hidden overflow-hidden rounded-[1.8rem] lg:block">
            <img src={photos.architecture} alt="Collegiate architecture in warm afternoon light" className="h-64 w-full object-cover" />
          </figure>
        </div>

        <div className="divide-y divide-[#101D3A]/10 border-y border-[#101D3A]/10">
          {partners.map(([name, path, logo, note], index) => (
            <motion.button
              key={path}
              onClick={() => navigate(path)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.05 }}
              className="group flex w-full items-center gap-5 py-6 text-left"
            >
              <span className="hidden w-10 font-editorial text-2xl text-[#D9A441] sm:block">0{index + 1}</span>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-institutional">
                <img src={logo} alt="" className="max-h-12 max-w-full object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-xl sm:text-2xl">{name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-[#526079]">{note}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#2455D6] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
