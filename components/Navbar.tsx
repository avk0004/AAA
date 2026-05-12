'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('no-scroll');
  };

  return (
    <>
      <header className={`nav ${isScrolled ? 'scrolled' : 'on-hero'}`} id="nav">
        <div className="container nav-inner">
          <Link href="/" className="logo">FOUR ROOT DIGITAL</Link>

          <nav className="nav-links">
            <Link href="#services" className="nav-link">Service</Link>
            <Link href="#process" className="nav-link">Process</Link>
            <Link href="#work" className="nav-link">Work</Link>
            <Link href="#pricing" className="nav-link">Pricing</Link>
          </nav>

          <Link href="#pricing" className="button button--nav">
            <span className="inner">Work With Us</span>
          </Link>

          <button 
            className={`nav-burger ${isMenuOpen ? 'open' : ''}`} 
            id="navBurger" 
            aria-label="Toggle Menu"
            onClick={toggleMenu}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`} id="mobileMenu">
        <nav className="mobile-links">
          <Link href="#services" className="mobile-link" onClick={closeMenu}>Services</Link>
          <Link href="#work" className="mobile-link" onClick={closeMenu}>Work</Link>
          <Link href="#process" className="mobile-link" onClick={closeMenu}>Process</Link>
          <Link href="#pricing" className="mobile-link" onClick={closeMenu}>Pricing</Link>
        </nav>
      </div>
    </>
  );
}
