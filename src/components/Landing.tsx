import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-portrait" aria-hidden="true">
          <div className="landing-portrait-smoke"></div>
          <div className="landing-portrait-frame">
            <img
              src="/images/hero-portrait.jpg"
              alt=""
              className="landing-portrait-img"
            />
            <div className="landing-portrait-tint"></div>
          </div>
          <div className="landing-portrait-vignette"></div>
        </div>
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              LIKHITH
              <br />
              <span>M</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Creative</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">AI Enthusiast</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">AI Enthusiast</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
