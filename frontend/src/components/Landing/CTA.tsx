import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui";

export default function CTA() {
  const navigate = useNavigate();
  return (
    <section className="lp-container" style={{ paddingBottom: 110 }}>
      <Reveal>
        <div className="lp-cta">
          <div className="lp-cta-grid" />
          <div className="lp-cta-orb" />
          <div className="lp-cta-inner">
            <div>
              <div className="k">Your first problem is waiting</div>
              <h2>Step into the lab.</h2>
              <p>Make an account in seconds and submit your first solution today.</p>
            </div>
            <div className="lp-cta-btns">
              <button className="lp-btn lp-btn-dark" onClick={() => navigate("/login")}>
                Create free account <ArrowRight size={18} />
              </button>
              <button className="lp-btn lp-btn-outline-dark" onClick={() => navigate("/questions")}>
                Browse problems
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
