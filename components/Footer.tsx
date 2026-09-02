import Link from 'next/link';
import styles from './Footer.module.css';

interface FooterProps {
  dict: any;
}

export default function Footer({ dict }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* คอลัมน์ 1: ข้อมูลร้าน */}
        <div className={styles.column}>
          <h3 className={styles.brand}>MIA BELLA</h3>
          <p className={styles.desc}>{dict.footer.about_desc}</p>
        </div>

        {/* คอลัมน์ 2: ช่องทางติดต่อ */}
        <div className={styles.column}>
          <h4 className={styles.title}>{dict.footer.contact}</h4>
          <ul className={styles.links}>
            <li>📍 {dict.footer.address}</li>
            <li>
              <Link href="https://linktr.ee/Miaa_bella_7" target="_blank">
                📅 Book an appointment / Inquire
              </Link>
            </li>
          </ul>
        </div>

        {/* คอลัมน์ 3: โซเชียลมีเดีย */}
        <div className={styles.column}>
          <h4 className={styles.title}>{dict.footer.follow}</h4>
          <ul className={styles.socialLinks}>
            <li>
              {/* ลิงก์ไป IG ของร้าน */}
              <Link href="https://www.instagram.com/mia.amore_tattoo.studio/" target="_blank">
                Instagram
              </Link>
            </li>
          </ul>
        </div>

      </div>

      <div className={styles.copyright}>
        <p>&copy; {currentYear} Mia Bella Tattoo. {dict.footer.rights}.</p>
      </div>
    </footer>
  );
}