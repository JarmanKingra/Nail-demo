
"use client";

import { useState } from "react";
import styles from "./navbar.module.css";

export default function Navbar({business}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Gallery", href: "#gallery" },
    { name: "Book Now", href: "#booking" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>

      {/* Logo */}
      <a href="#home" className={styles.logo} onClick={closeMenu}>
        <svg viewBox="0 0 50 42" fill="none">
          <path
            d="M25 4C18 11 15 18 25 26C35 18 32 11 25 4Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M25 26C14 26 9 20 8 13C17 13 23 18 25 26Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M25 26C36 26 41 20 42 13C33 13 27 18 25 26Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M25 26V38"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      <span>{business.name}</span>
      </a>

      {/* Desktop Navigation */}
      <nav className={styles.desktopNav}>
        {navLinks.map((link, index) => (
          <a
            key={link.name}
            href={link.href}
            className={index === 0 ? styles.activeLink : ""}
          >
            {link.name}
          </a>
        ))}
      </nav>

      {/* Desktop Appointment */}
      <a href="#booking" className={styles.headerButton}>
        <svg viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="5"
            width="18"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7 3V7M17 3V7M3 10H21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M8 14H11V17H8V14Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span>Book Appointment</span>
      </a>

      {/* Mobile Menu Toggle */}
      <button
        className={`${styles.menuButton} ${
          menuOpen ? styles.menuButtonOpen : ""
        }`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Mobile Navigation */}
      <nav
        className={`${styles.mobileNav} ${
          menuOpen ? styles.mobileNavOpen : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileNavHeader}>
          <span>EXPLORE NAILTECH</span>
          <span className={styles.navOrnament}>✧</span>
        </div>

        <div className={styles.mobileLinks}>
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              style={{ "--i": index }}
            >
              <span className={styles.linkNumber}>
                0{index + 1}
              </span>
              <span className={styles.linkName}>{link.name}</span>
              <span className={styles.linkArrow}>↗</span>
            </a>
          ))}
        </div>

        <a
          href="#booking"
          className={styles.mobileBookButton}
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
        >
          <span>Book Your Experience</span>
          <span>→</span>
        </a>

        <div className={styles.mobileNavFooter}>
          <span>CARE · STYLE · CONFIDENCE</span>
          <span>✧</span>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      <div
        className={`${styles.menuBackdrop} ${
          menuOpen ? styles.menuBackdropOpen : ""
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

    </header>
  );
}