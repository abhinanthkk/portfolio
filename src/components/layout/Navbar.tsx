import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: '#home',           label: 'Home' },
  { href: '#about',          label: 'About' },
  { href: '#skills',         label: 'Skills' },
  { href: '#projects',       label: 'Projects' },
  { href: '#experience',     label: 'Experience' },
  { href: '#education',      label: 'Education' },
  { href: '#certifications', label: 'Certificates' },
  { href: '#contact',        label: 'Contact' },
];

interface NavbarProps {
  onOpenPalette: () => void;
}

export default function Navbar({ onOpenPalette }: NavbarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.replace('#', ''));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="nav" aria-label="Main">
      <div className="container nav__inner">
        <a href="/" className="wordmark">
          Abhinanth K K
        </a>

        <div className="nav__links">
          {navLinks.map((link) => {
            const active = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                className="nav__link"
                aria-current={active ? 'true' : undefined}
              >
                {link.label}
              </a>
            );
          })}

          <button onClick={onOpenPalette} className="btn btn--quiet btn--small" type="button">
            Jump to <kbd>Ctrl K</kbd>
          </button>
        </div>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="icon-btn nav__toggle"
          type="button"
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {isMobileOpen && (
        <div className="nav__menu" id="mobile-menu">
          <div className="container">
            {navLinks.map((link) => {
              const active = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  aria-current={active ? 'true' : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
