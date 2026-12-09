import "../../components/Landing/landing.css";
import LandingNavbar from "../../components/Landing/LandingNavbar";
import Hero from "../../components/Landing/Hero";
import SpecStrip from "../../components/Landing/SpecStrip";
import Tracks from "../../components/Landing/Tracks";
import Judge from "../../components/Landing/Judge";
import Ranking from "../../components/Landing/Ranking";
import CTA from "../../components/Landing/CTA";
import Footer from "../../components/Footer";

export default function Landing() {
  return (
    <div className="lp">
      <LandingNavbar />
      <main>
        <Hero />
        <SpecStrip />
        <Tracks />
        <Judge />
        <Ranking />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
