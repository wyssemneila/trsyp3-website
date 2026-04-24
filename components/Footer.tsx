"use client";

import TRSYPLogo from "./TRSYPLogo";

const LINKS = ["Home", "TRSYP", "Program", "Sponsors", "IEEE Partners", "FAQ"];

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <TRSYPLogo size={52} />
      </div>

      <ul className="footer-links">
        {LINKS.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}>{link}</a>
          </li>
        ))}
      </ul>

      <div className="footer-socials">
        <a href="#" className="footer-social" aria-label="Facebook"><FacebookIcon /></a>
        <a href="#" className="footer-social" aria-label="Instagram"><InstagramIcon /></a>
        <a href="#" className="footer-social" aria-label="LinkedIn"><LinkedInIcon /></a>
      </div>

      <p className="footer-copyright">IEEE TRSYP 3.0 — All Rights Reserved</p>

      <div className="footer-diamonds">
        <span /><span /><span />
      </div>
    </footer>
  );
}
