import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { photos } from "../data/photography";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#071422] text-white">
      <div className="relative min-h-[380px]">
        <img src={photos.lawn} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,20,34,0.92),rgba(27,62,156,0.72)_55%,rgba(91,58,140,0.78))]" />
        <div className="relative mx-auto flex max-w-[1440px] flex-col justify-end gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-20">
          <div>
            <p className="eyebrow text-[#F2D898]">The next conversation</p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(2.8rem,6vw,5.4rem)]">
              Bring the record. <span className="serif text-[#F2D898]">We’ll read it properly.</span>
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F7F3EA] px-6 py-3.5 text-sm font-semibold text-[#101D3A] transition hover:-translate-y-0.5"
          >
            Contact the desk <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_.7fr_.9fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 rounded-full bg-white object-contain p-1" />
            <div>
              <p className="font-display text-lg">Synergy Scholars Academia</p>
              <p className="text-xs uppercase tracking-[0.18em] text-white/50">Advisory for international study</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            We introduce experienced professionals to partner universities for doctoral, executive, and honorary academic pathways.
          </p>
        </div>
        <div>
          <h3 className="eyebrow mb-4 text-[#9AC0FF]">Explore</h3>
          {[
            ["/", "Home"],
            ["/about", "About"],
            ["/contact", "Contact"],
            ["/enroll", "Enroll"],
            ["/phd", "PhD"],
            ["/mba", "MBA"],
            ["/dba", "DBA"],
            ["/honorary-doctorate", "Honorary Doctorate"],
            ["/honorary-professorship", "Honorary Professorship"],
          ].map(([path, label]) => (
            <Link key={path} to={path} className="block border-b border-white/10 py-2.5 text-sm text-white/70 hover:text-[#F2D898]">
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="eyebrow mb-4 text-[#F2A45B]">Studios</h3>
          <a href="mailto:info@synergyscholars.com" className="mb-3 flex gap-3 text-sm text-white/75 hover:text-white">
            <Mail className="mt-0.5 h-4 w-4 text-[#F2D898]" /> info@synergyscholars.com
          </a>
          <a href="tel:+19177304763" className="mb-3 flex gap-3 text-sm text-white/75 hover:text-white">
            <Phone className="mt-0.5 h-4 w-4 text-[#F2D898]" /> +1 (917) 730-4763
          </a>
          <p className="mb-3 flex gap-3 text-sm text-white/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2D898]" /> 124 City Road, London EC1V 2NX
          </p>
          <p className="mb-6 flex gap-3 text-sm text-white/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2D898]" /> 30 N Gould St, Sheridan, WY 82801
          </p>
          <div className="flex gap-3">
            <a href="https://www.instagram.com/synergy_scholars_academia" target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-white/20 p-3 hover:border-[#F2D898]">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="http://facebook.com/people/Synergy-Scholars-Academia/61587252902623/" target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full border border-white/20 p-3 hover:border-[#F2D898]">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 border-t border-white/10 px-5 py-6 text-xs text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <span>© {new Date().getFullYear()} Synergy Scholars Academia</span>
        <div className="flex flex-wrap gap-5">
          <Link to="/privacy-policy" className="hover:text-white">Privacy</Link>
          <Link to="/terms-and-conditions" className="hover:text-white">Terms</Link>
          <Link to="/refund-policy" className="hover:text-white">Refunds</Link>
          <Link to="/disclaimer" className="hover:text-white">Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
}
