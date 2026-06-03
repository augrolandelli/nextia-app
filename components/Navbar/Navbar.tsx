'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Navbar.module.css';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Soluciones', href: '/#soluciones' },
  { label: 'Casos',      href: '/casos-de-uso' },
  { label: 'Proceso',    href: '/proceso'      },
  { label: 'FAQ',        href: '/#faq'         },
  { label: 'Contacto',   href: '/#contacto'    },
];

export default function Navbar(): React.ReactElement {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = (): void => { setScrolled(window.scrollY > 20); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={styles.wrapper}>
      <nav className={`${styles.bubble} ${scrolled ? styles.scrolled : ''}`}>

        {/* ── Logo ── */}
        <Link href="/" className={styles.logo} aria-label="Nextia — inicio">
          <Image
            src="/images/nombre_sinfondo.png"
            alt="Nextia"
            width={120}
            height={36}
            priority
            className={styles.logoImg}
          />
        </Link>

        {/* ── Desktop links ── */}
        <ul className={styles.links} role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={styles.link}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── CTA ── */}
        <Link href="/#contacto" className={styles.cta}>
          Agendar demo
        </Link>

        {/* ── Mobile hamburger ── */}
        <button
          className={styles.hamburger}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
        </button>
      </nav>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <div className={styles.drawer}>
          <ul role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={styles.drawerLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#contacto"
            className={styles.drawerCta}
            onClick={() => setMenuOpen(false)}
          >
            Agendar demo
          </Link>
        </div>
      )}
    </header>
  );
}
