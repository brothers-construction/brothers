'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Construction', href: '/construction' },
  { label: 'Magazine', href: '/magazine' },
  { label: 'About Us', href: '/about' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <Link className="brand-link" href="/" onClick={closeMenu}>
        <BrandLogo />
      </Link>

      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {navLinks.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={isActive ? 'nav-active' : undefined}
            >
              {item.label}
            </Link>
          );
        })}
        <Link className="nav-cta-mobile" href="/#contact" onClick={closeMenu}>
          Start a project <ArrowUpRight size={15} />
        </Link>
      </nav>

      <Link className="header-cta" href="/#contact">
        Start a project <ArrowUpRight size={15} />
      </Link>
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
