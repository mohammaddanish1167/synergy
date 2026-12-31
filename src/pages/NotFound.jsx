import { Link } from "react-router-dom";
import { photos } from "../data/photography";

function NotFound() {
  return (
    <div className="relative flex min-h-[80svh] items-end overflow-hidden bg-[#101D3A]">
      <img src={photos.library} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071422] via-[#071422]/70 to-[#071422]/25" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 lg:px-10">
        <p className="eyebrow text-[#F2D898]">404</p>
        <h1 className="display mt-4 text-[clamp(3.2rem,8vw,7rem)] text-white">
          This page has <span className="serif text-[#F2D898]">left the library.</span>
        </h1>
        <p className="mt-4 max-w-lg text-white/75">The address does not match a pathway, a university, or a policy on this site.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="rounded-full bg-[#F7F3EA] px-5 py-3 text-sm font-semibold text-[#101D3A]">Return home</Link>
          <Link to="/contact" className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white">Contact the desk</Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
