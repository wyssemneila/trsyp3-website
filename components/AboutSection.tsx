"use client";

import TRSYPLogo from "./TRSYPLogo";

export default function AboutSection() {
  return (
    <section id="trsyp" className="about-section">
      <div className="about-inner">
        {/* Left — text */}
        <div className="about-text">
          <div className="section-eyebrow">
            TRSYP 3.0&nbsp;<span className="diamond">◆</span>&nbsp;About
          </div>
          <div className="section-dots">
            <span /><span /><span />
          </div>

          <div className="about-body">
            <p>
              The Tunisian RAS Student and Young Professional Congress (TRSYP), organized by the
              IEEE INSAT Student Branch in collaboration with the IEEE RAS Tunisia Section, serves
              as the annual flagship gathering of robotics enthusiasts, bringing together
              participants from across Tunisia and beyond.
            </p>
            <p>
              In its third edition, TRSYP 3.0 highlights Human–Robot Symbiosis as a foundational
              paradigm for next-generation robotic systems. The congress explores the co-design of
              human-centered solutions that integrate robotic capabilities — perception, autonomy,
              and precision — with human strengths such as decision-making, ethics, and
              adaptability.
            </p>
            <p>
              Through workshops and competitions based on real-world needs, participants develop
              robotic systems evaluated not only for technical performance, but also for societal
              impact, inclusive design, and ethical compliance. TRSYP 3.0 thus provides technical
              partners with a strategic platform to experiment with, validate, and deploy robotics
              technologies that deliver meaningful societal impact.
            </p>
          </div>

          <div className="about-cta">
            <a href="#register" className="btn-primary">Register Now</a>
          </div>
        </div>

        {/* Right — image frame */}
        <div className="about-image-wrap">
          {/* Placeholder image — replace with actual robot photo */}
          <div
            style={{
              width: "100%",
              aspectRatio: "4/5",
              background: "linear-gradient(135deg, #0a2a1e 0%, #1a0a20 50%, #0a1520 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255,255,255,0.1)",
              fontSize: 14,
              fontFamily: "var(--font-heading)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            [ Robot Photo ]
          </div>

          <div className="about-img-overlay" />

          <div className="about-img-logo" style={{ zIndex: 2 }}>
            <TRSYPLogo size={18} />
          </div>

          <div className="about-img-vertical" style={{ zIndex: 2 }}>
            <span>Human–Robot Symbiosis</span>
          </div>

          <div className="about-img-bar" style={{ zIndex: 2 }}>
            <span>◆</span>
            Event Theme
            <span>◆</span>
            Event
          </div>
        </div>
      </div>
    </section>
  );
}
