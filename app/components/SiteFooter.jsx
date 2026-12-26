'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import BrandLogo from './BrandLogo';

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.2.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.1-1.3-.1-.1-.3-.2-.6-.3l-1.7-.8c-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link className="brand-link" href="/">
              <BrandLogo dark />
            </Link>
            <p className="footer-tagline">
              Patna’s premier bespoke architectural, turnkey construction, and
              luxury interior design studio. Crafting generational landmarks
              across Bihar.
            </p>
            <p className="footer-address">
              <MapPin size={14} /> Fazal Imam Complex, 3rd Floor, Frazer Road,
              Patna - 800001
            </p>
            <div className="footer-contact-links">
              <a href="tel:+918507069414">
                <Phone size={13} /> +91 85070 69414
              </a>
              <a
                href="https://wa.me/919582094524"
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={14} /> WhatsApp Chat: +91 95820 94524
              </a>
              <a href="mailto:info@brothersconstructions.in">
                <Mail size={14} /> info@brothersconstructions.in
              </a>
              <span>
                <Clock size={13} /> Hours: Mon – Sat, 10:00 AM – 8:00 PM
              </span>
            </div>
          </div>

          <div className="footer-nav">
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/construction">Construction</Link>
            <Link href="/magazine">Magazine</Link>
            <Link href="/about">About Us</Link>
          </div>

          <a className="back-top" href="#top">
            BACK TO TOP <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 BROTHERS CONSTRUCTION &amp; INTERIOR • Fazal Imam Complex,
            Frazer Road, Patna - 800001
          </span>
          <div className="socials">
            <a
              href="https://wa.me/919582094524"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={16} />
            </a>
            <Link href="/#contact" aria-label="Instagram">
              <Instagram size={16} />
            </Link>
            <Link href="/#contact" aria-label="Facebook">
              <Facebook size={16} />
            </Link>
            <Link href="/#contact" aria-label="LinkedIn">
              <Linkedin size={16} />
            </Link>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-to-top-fab"
          onClick={scrollToTop}
          aria-label="Move to top of page"
          title="Back to top"
        >
          <ArrowUp size={20} strokeWidth={2.2} />
        </button>
      )}

      <a
        className="whatsapp"
        href="https://wa.me/919582094524"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Chat: +91 95820 94524"
      >
        <WhatsAppIcon size={20} />
      </a>
    </>
  );
}
