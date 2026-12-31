import { photos } from "../data/photography";

const scenes = [
  {
    image: photos.research,
    alt: "A researcher at a laboratory bench",
    title: "Researchers",
    copy: "People ready to spend years on a question, with a doctorate structured around original work.",
  },
  {
    image: photos.seminar,
    alt: "An executive seminar in session",
    title: "Working leaders",
    copy: "Managers and founders who need a degree that respects a calendar already full of responsibility.",
  },
  {
    image: photos.graduation,
    alt: "Academic dress at a graduation ceremony",
    title: "Established careers",
    copy: "Professionals whose public contribution may be considered for honorary academic recognition.",
  },
];

export default function HiringPartners() {
  return (
    <section className="relative overflow-hidden bg-[#101D3A] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -left-6 top-6 font-display text-[18vw] font-semibold leading-none text-white/[0.04]">
        STUDY
      </div>
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="eyebrow text-[#7CE4DF]">Who the work is for</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.8rem)]">
            Not a campus tour. <span className="serif text-[#F2D898]">A professional life, continued.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/70">
            The rooms below are the kinds of places these pathways belong to. They are not a claim about where any graduate is employed.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {scenes.map((scene, index) => (
            <figure key={scene.title} className={`group relative overflow-hidden rounded-[1.6rem] ${index === 1 ? "md:-mt-8" : "md:mt-8"}`}>
              <img src={scene.image} alt={scene.alt} className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071422] via-[#071422]/75 to-transparent p-6">
                <h3 className="font-display text-2xl">{scene.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{scene.copy}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
