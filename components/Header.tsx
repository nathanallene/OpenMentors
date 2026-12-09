"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <a className="brand" href="#home">
          <svg
            width="39"
            height="32"
            viewBox="0 0 48 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 28C7 13 17 5 31 5"
              stroke="currentColor"
              strokeWidth="5.5"
            ></path>
            <path
              d="M15 28C18 16 25 11 34 14C40 16 43 21 44 28"
              stroke="currentColor"
              strokeWidth="5.5"
            ></path>
          </svg>
          ForAIMentors
        </a>
        <nav className="navlinks">
          <a href="#services">Services</a>
          <a href="#approach">Our approach</a>
          <a href="#insights">Insights</a>
          <a href="#faq">FAQ</a>
        </nav>
        <details className="nav-menu">
          <summary>Menu</summary>
          <nav>
            <a href="#services">Services</a>
            <a href="#approach">Our approach</a>
            <a href="#insights">Insights</a>
            <a href="#faq">FAQ</a>
          </nav>
        </details>
        <a className="btn" href="#contact">
          Get in touch ↗
        </a>
      </div>
    </header>
  );
}
