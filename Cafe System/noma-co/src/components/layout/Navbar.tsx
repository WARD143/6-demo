'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link href="/">NOMA & CO.</Link>
        </div>
        
        <div className={styles.desktopNav}>
          <div className={styles.links}>
            <Link href="/menu" className={styles.navLink}>Menu</Link>
            <Link href="/about" className={styles.navLink}>Our Story</Link>
            <Link href="/gallery" className={styles.navLink}>Gallery</Link>
            <Link href="/contact" className={styles.navLink}>Contact</Link>
          </div>
          <Link href="/reserve" className={styles.reserveBtn}>
            Reserve a Table
          </Link>
        </div>

        <button className={styles.mobileMenuBtn} onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className={styles.mobileNav}>
          <Link href="/menu" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Menu</Link>
          <Link href="/about" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Our Story</Link>
          <Link href="/gallery" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Gallery</Link>
          <Link href="/contact" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Contact</Link>
          <Link href="/reserve" className={styles.mobileReserveBtn} onClick={toggleMobileMenu}>
            Reserve a Table
          </Link>
        </div>
      )}
    </nav>
  );
}
