import Link from 'next/link';
import styles from './Footer.module.css';

interface FooterProps {
  lang: string;
  dict: {
    contact: string;
    follow: string;
    address: string;
    rights: string;
  };
}

export default function Footer({ lang, dict }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* คอลัมน์ที่ 1: ชื่อร้านและที่อยู่ */}
        <div className={styles.section}>
          <h3>TattooStudio</h3>
          <p className={styles.text}>{dict.address}</p>
        </div>

        {/* คอลัมน์ที่ 2: ช่องทางการติดต่อ */}
        <div className={styles.section}>
          <h3>{dict.contact}</h3>
          <p className={styles.text}>Tel: 080-000-0000</p>
          <p className={styles.text}>Line: @tattoostudio</p>
        </div>

        {/* คอลัมน์ที่ 3: โซเชียลมีเดีย */}
        <div className={styles.section}>
          <h3>{dict.follow}</h3>
          <div className={styles.socials}>
            <Link href="#" target="_blank" rel="noopener noreferrer">Instagram</Link>
            <Link href="#" target="_blank" rel="noopener noreferrer">Facebook</Link>
          </div>
        </div>

      </div>

      {/* แถบด้านล่างสุด */}
      <div className={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} TattooStudio. {dict.rights}.</p>
      </div>
    </footer>
  );
}