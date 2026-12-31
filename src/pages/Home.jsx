import Hero from "../components/Hero";
import PartnerOrbit from "../components/PartnerOrbit";
import FeaturedCourses from "../components/FeaturedCourses";
import ApplicationProcess from "../components/ApplicationProcess.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import HiringPartners from "../components/HiringPartners";
import FAQ from "../components/FAQ";
import { faqs } from "../data/faqs";

function Home() {
  return (
    <div className="bg-[#F7F3EA]">
      <Hero />
      <PartnerOrbit />
      <FeaturedCourses />
      <ApplicationProcess />
      <WhyChooseUs />
      <HiringPartners />
      <FAQ faqs={faqs} />
    </div>
  );
}

export default Home;
