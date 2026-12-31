import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo.png";
import { photos } from "../data/photography";

const programs = [
  ["/honorary-doctorate", "Honorary Doctorate", "Lifetime recognition"],
  ["/honorary-professorship", "Honorary Professorship", "Academic distinction"],
  ["/phd", "PhD", "Research doctorate"],
  ["/mba", "MBA", "Executive leadership"],
  ["/dba", "DBA", "Applied doctorate"],
];

const universities = [
  ["/kennedy-university", "Kennedy University"],
  ["/american-management-university", "American Management University"],
  ["/kennedy-baptist-university", "Kennedy Baptist University"],
  ["/central-global-university", "Central Global University"],
  ["/euro-asian-university", "Euro-Asian University"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 18);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
    setMobileGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onHero = location.pathname === "/" && !scrolled && !open;
  const ink = onHero ? "text-white" : "text-[#101D3A]";
  const muted = onHero ? "text-white/75 hover:text-white" : "text-[#3c4a63] hover:text-[#101D3A]";
  const active = (path) => location.pathname === path;

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          onHero ? "bg-transparent" : "bg-[#FBF8F3]/92 shadow-[0_10px_40px_-24px_rgba(16,29,58,0.45)] backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <Link to="/" className={`flex items-center gap-3 ${ink}`}>
            <img src={logo} alt="" className="h-11 w-11 rounded-full bg-white object-contain p-1" />
            <span className="leading-tight">
              <span className="block font-display text-[15px] font-semibold tracking-tight">Synergy Scholars</span>
              <span className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${onHero ? "text-[#F2D898]" : "text-[#873B59]"}`}>
                Academia
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <Link to="/" className={`px-3 py-2 text-sm font-semibold ${active("/") ? (onHero ? "text-[#F2D898]" : "text-[#2455D6]") : muted}`}>
              Home
            </Link>

            <div className="relative" onMouseEnter={() => setMenu("programs")} onMouseLeave={() => setMenu(null)}>
              <button className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold ${muted}`} aria-expanded={menu === "programs"}>
                Programs <ChevronDown className={`h-4 w-4 transition ${menu === "programs" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {menu === "programs" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute left-0 top-full w-[560px] overflow-hidden rounded-3xl border border-[#101D3A]/10 bg-[#FBF8F3] text-[#101D3A] shadow-institutional-lg"
                  >
                    <div className="grid grid-cols-[1.2fr_.8fr]">
                      <div className="p-3">
                        {programs.map(([path, label, note]) => (
                          <Link key={path} to={path} className="group flex items-center justify-between rounded-2xl px-4 py-3 hover:bg-[#101D3A] hover:text-white">
                            <span>
                              <span className="block font-semibold">{label}</span>
                              <span className="text-xs text-[#526079] group-hover:text-white/70">{note}</span>
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-[#D9A441]" />
                          </Link>
                        ))}
                      </div>
                      <div className="relative m-3 overflow-hidden rounded-2xl">
                        <img src={photos.library} alt="A quiet university library" className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101D3A] via-[#101D3A]/20 to-transparent" />
                        <p className="absolute bottom-4 left-4 right-4 font-editorial text-xl text-white">Five pathways. One standard of care.</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative" onMouseEnter={() => setMenu("universities")} onMouseLeave={() => setMenu(null)}>
              <button className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold ${muted}`} aria-expanded={menu === "universities"}>
                Universities <ChevronDown className={`h-4 w-4 transition ${menu === "universities" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {menu === "universities" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute left-0 top-full w-[340px] rounded-3xl border border-[#101D3A]/10 bg-[#FBF8F3] p-3 text-[#101D3A] shadow-institutional-lg"
                  >
                    {universities.map(([path, label]) => (
                      <Link key={path} to={path} className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold hover:bg-[#E7F6F5]">
                        {label}
                        <ArrowUpRight className="h-4 w-4 text-[#0D5D63]" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/about" className={`px-3 py-2 text-sm font-semibold ${active("/about") ? "text-[#2455D6]" : muted}`}>
              About
            </Link>
            <Link to="/contact" className={`px-3 py-2 text-sm font-semibold ${active("/contact") ? "text-[#2455D6]" : muted}`}>
              Contact
            </Link>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/contact"
              className={`focus-ring rounded-full px-4 py-2.5 text-sm font-semibold ${onHero ? "text-white hover:text-[#F2D898]" : "text-[#101D3A] hover:text-[#2455D6]"}`}
            >
              Talk to an advisor
            </Link>
            <Link
              to="/enroll"
              className="focus-ring rounded-full bg-[#D9A441] px-5 py-2.5 text-sm font-semibold text-[#101D3A] shadow-gold-glow transition hover:-translate-y-0.5 hover:bg-[#F2D898]"
            >
              Enroll
            </Link>
          </div>

          <button
            onClick={() => setOpen(true)}
            className={`rounded-full p-2 lg:hidden ${ink}`}
            aria-label="Open menu"
          >
            <Menu />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-[#0B1B33] text-white lg:hidden"
          >
            <div className="flex h-[84px] items-center justify-between px-5">
              <span className="eyebrow text-[#F2D898]">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-full border border-white/20 p-2">
                <X />
              </button>
            </div>
            <div className="px-5 pb-16">
              <Link to="/" className="block border-b border-white/10 py-4 font-display text-4xl">Home</Link>
              <button onClick={() => setMobileGroup(mobileGroup === "p" ? null : "p")} className="flex w-full items-center justify-between border-b border-white/10 py-4 text-left font-display text-4xl text-[#9AC0FF]">
                Programs <ChevronDown className={mobileGroup === "p" ? "rotate-180" : ""} />
              </button>
              {mobileGroup === "p" && programs.map(([path, label]) => (
                <Link key={path} to={path} className="block py-2 pl-2 text-lg text-white/75">{label}</Link>
              ))}
              <button onClick={() => setMobileGroup(mobileGroup === "u" ? null : "u")} className="flex w-full items-center justify-between border-b border-white/10 py-4 text-left font-display text-4xl text-[#7CE4DF]">
                Universities <ChevronDown className={mobileGroup === "u" ? "rotate-180" : ""} />
              </button>
              {mobileGroup === "u" && universities.map(([path, label]) => (
                <Link key={path} to={path} className="block py-2 pl-2 text-lg text-white/75">{label}</Link>
              ))}
              <Link to="/about" className="block border-b border-white/10 py-4 font-display text-4xl">About</Link>
              <Link to="/contact" className="block border-b border-white/10 py-4 font-display text-4xl">Contact</Link>
              <Link to="/enroll" className="mt-8 inline-flex rounded-full bg-[#D9A441] px-6 py-3 font-semibold text-[#101D3A]">
                Enroll
              </Link>
              <img src={photos.campus} alt="" className="mt-10 h-40 w-full rounded-[1.6rem] object-cover" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
