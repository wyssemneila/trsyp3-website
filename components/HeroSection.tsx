"use client";

import { useEffect, useRef, useState } from "react";
import TRSYPLogo from "./TRSYPLogo";

const TARGET = new Date("2026-10-03T00:00:00");

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function StatNum({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done.current) {
          done.current = true;
          let start = 0;
          const step = Math.ceil(target / 50);
          const timer = setInterval(() => {
            start = Math.min(start + step, target);
            setCount(start);
            if (start >= target) clearInterval(timer);
          }, 30);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref} className="hero-stat-num">{count}+</div>;
}

export default function HeroSection() {
  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    const diff = Math.ceil((TARGET.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    setDaysLeft(Math.max(0, diff));
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        {/* Replace src with actual robot/congress photo */}
        <div
          style={{
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(135deg, #000 0%, #050d09 25%, #0a1a14 50%, #0d0d1a 75%, #000 100%)",
            position: "relative",
          }}
        >
          {/* Animated subtle glow effect */}
          <div
            style={{
              position: "absolute",
              right: "5%",
              top: "10%",
              width: "45%",
              height: "80%",
              background:
                "radial-gradient(ellipse at center, rgba(0,239,167,0.07) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "10%",
              top: "30%",
              width: "30%",
              height: "50%",
              background:
                "radial-gradient(ellipse at center, rgba(255,33,152,0.05) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-logo">
          <TRSYPLogo size={56} />
        </div>

        <div className="hero-subtitle">
          <span>IEEE Tunisian RAS</span>
          <span>Student &amp; Young Professional Congress</span>
        </div>

        <div className="hero-countdown">{daysLeft} Days Left</div>

        <div className="hero-date-row">
          <div className="hero-date-item">
            <CalendarIcon />
            3–4 October 2026
          </div>
          <div className="hero-date-item">
            <PinIcon />
            TBD
          </div>
        </div>

        <div className="hero-buttons">
          <a href="#register" className="btn-primary">Register Now</a>
          <a href="#trsyp" className="btn-outline">Learn More</a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">2</div>
            <div className="hero-stat-label">Days of Innovation</div>
          </div>
          <div className="hero-stat-sep">◆</div>
          <div className="hero-stat">
            <StatNum target={350} />
            <div className="hero-stat-label">Participants</div>
          </div>
          <div className="hero-stat-sep">◆</div>
          <div className="hero-stat">
            <StatNum target={20} />
            <div className="hero-stat-label">Speakers &amp; Experts</div>
          </div>
        </div>
      </div>
    </section>
  );
}
