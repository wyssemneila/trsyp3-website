"use client";

import { useState } from "react";
import TRSYPLogo from "./TRSYPLogo";

const NAV_LINKS = ["Home", "TRSYP", "Program", "Sponsors", "IEEE Partners", "FAQ"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <TRSYPLogo size={24} />
        </div>

        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}>{link}</a>
            </li>
          ))}
        </ul>

        <a href="#register" className="btn-register" style={{ display: "flex" }}>
          Register Now
        </a>

        <button
          className="nav-hamburger"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`nav-mobile-menu${open ? " open" : ""}`}>
        <button
          onClick={() => setOpen(false)}
          style={{
            position: "absolute",
            top: 20,
            right: 24,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 32,
            cursor: "pointer",
          }}
          aria-label="Close menu"
        >
          ×
        </button>
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}
        <a href="#register" className="btn-register" onClick={() => setOpen(false)}>
          Register Now
        </a>
      </div>
    </>
  );
}
