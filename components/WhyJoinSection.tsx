"use client";

const CARDS = [
  {
    icon: "⭐",
    text: "Network with 350+ Engineers, Students, & YPs from Tunisia",
  },
  {
    icon: "🎖️",
    text: "Compete in Real-World Robotics Challenges",
  },
  {
    icon: "🎙️",
    text: "Learn from 20+ Industry Experts & Researchers",
  },
];

export default function WhyJoinSection() {
  return (
    <section id="program" className="why-section">
      <div className="why-inner">
        <div className="section-eyebrow">
          Why Join Us?&nbsp;<span className="diamond">◆</span>&nbsp;Compete &amp; Grow
        </div>
        <div className="section-dots">
          <span /><span /><span />
        </div>

        <div className="why-cards">
          {CARDS.map((card, i) => (
            <div key={i} className="why-card">
              <div className="why-card-icon">{card.icon}</div>
              <div className="why-card-text">{card.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
