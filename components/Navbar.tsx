"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react'; // นำเข้า useEffect
import styles from './Navbar.module.css';

interface NavbarProps {
  lang: string;
  dict: {
    home: string;
    gallery: string;
    booking: string;
  };
}

export default function Navbar({ lang, dict }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false); // สถานะตรวจจับการเลื่อนจอ

  // ฟังก์ชันสลับภาษา
  const switchLanguage = (newLang: string) => {
    if (!pathname) return '/';
    const segments = pathname.split('/');
    segments[1] = newLang;
    return segments.join('/');
  };

  const closeMenu = () => setIsOpen(false);

  // useEffect ตรวจจับการเลื่อนจอ (ถ้าเลื่อนลงเกิน 50px ให้เซ็ต scrolled เป็น true)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // ถ้ามีการเลื่อนจอ ให้เพิ่มคลาส .scrolled เข้าไป
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        {/* เปลี่ยนชื่อร้านตรงนี้ */}
        <Link href={`/${lang}`} onClick={closeMenu}>MIA BELLA</Link>
      </div>

      <button 
        className={styles.hamburger} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? '✕' : '☰'}
      </button>
      
      <div className={`${styles.menuContainer} ${isOpen ? styles.open : ''}`}>
        <ul className={styles.navLinks}>
          <li><Link href={`/${lang}`} onClick={closeMenu}>{dict.home}</Link></li>
          <li><Link href={`/${lang}/gallery`} onClick={closeMenu}>{dict.gallery}</Link></li>
          <li>
            {/* เปลี่ยนลิงก์จองคิวให้ไป Linktree เหมือนหน้าแรก */}
            <Link href="https://linktr.ee/Miaa_bella_7" target="_blank" onClick={closeMenu}>
              {dict.booking}
            </Link>
          </li>
        </ul>

        <div className={styles.langSwitcher}>
          <Link 
            href={switchLanguage('th')} 
            className={lang === 'th' ? styles.activeLang : ''}
          >
            TH
          </Link>
          <span> | </span>
          <Link 
            href={switchLanguage('en')} 
            className={lang === 'en' ? styles.activeLang : ''}
          >
            EN
          </Link>
        </div>
      </div>
    </nav>
  );
}