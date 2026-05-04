'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';

const links = [
  { href: '/properties', label: 'Properties' },
  { href: '/bonds', label: 'Bonds' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/about', label: 'About' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Hide global nav inside the dashboard — it has its own shell.
  if (pathname?.startsWith('/dashboard')) {
    return null;
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`} id="nav">
        <div className="nav-inner">
          <Link href="/" className="logo-link" aria-label="TokenAsset home">
            <Logo />
          </Link>

          <button
            className={`menu-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
            <span className="lines" aria-hidden="true">
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`menu-overlay ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div
          className="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          onClick={(e) => e.stopPropagation()}
        >
          <ul className="menu-list">
            {links.map((l, i) => {
              const active = pathname === l.href;
              return (
                <li
                  key={l.href}
                  style={{ transitionDelay: open ? `${0.08 + i * 0.06}s` : '0s' }}
                >
                  <Link
                    href={l.href}
                    className={active ? 'is-active' : ''}
                    onClick={() => setOpen(false)}
                  >
                    <span className="menu-num">0{i + 1}</span>
                    <span className="menu-label">{l.label}</span>
                    <span className="menu-arrow" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      >
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="menu-foot">
            <Link href="/properties" className="btn btn-primary" onClick={() => setOpen(false)}>
              Get started
              <span className="arrow" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
