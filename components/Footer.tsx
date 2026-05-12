'use client';

import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="logo">FOUR ROOT <span>DIGITAL</span></Link>
            <p className="footer-tagline">We build digital presence that drives real growth.</p>
          </div>
          <div>
            <span className="footer-head">Company</span>
            <div className="footer-list">
              <Link href="#services">Services</Link>
              <Link href="#work">Our Work</Link>
              <Link href="#process">Process</Link>
            </div>
          </div>
          <div>
            <span className="footer-head">Resources</span>
            <div className="footer-list">
              <Link href="#faq">FAQ</Link>
              <Link href="#pricing">Pricing</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Four Root Digital. All rights reserved.</span>
          <span>Serving Clients Globally.</span>
        </div>
      </div>
    </footer>
  );
}
