"use client";

import Link from 'next/link';
import { motion } from 'framer-motion'; 
// 1. เพิ่ม useEffect เข้ามา
import { use, useState, useEffect } from 'react'; 
import styles from './page.module.css';
// 2. Import supabase ที่เราเพิ่งสร้าง
import { supabase } from '../../utils/supabase'; 

const mockDict = {
  th: {
    page: { title: "Mia Bella Tattoo", subtitle: "Tattoo & Piercing Shop in Bangkok" },
    navigation: { booking: "จองคิว", gallery: "ผลงาน" },
    home: { featured_works: "ผลงานเด่นของเรา", view_all: "ดูผลงานทั้งหมด" },
    about: {
      title: "รู้จักกับช่างของเรา",
      description: "Mia Bella Tattoo & Piercing Shop ร้านสักและเจาะร่างกายที่เน้นความสะอาด ปลอดภัย และใส่ใจทุกรายละเอียด งานทุกชิ้นออกแบบเฉพาะบุคคล เพื่อให้คุณได้รอยสักที่มีความหมายและสวยงามที่สุด",
      cert_title: "การันตีด้วยใบรับรองมาตรฐาน",
      cert_desc: "ผ่านการอบรมหลักสูตรความปลอดภัยและสุขอนามัยสำหรับช่างสัก มั่นใจได้ในความสะอาดทุกขั้นตอน"
    }
    // ลบ mockDict.tattoos ทิ้งไปได้เลยครับ เราไม่ใช้แล้ว!
  },
  en: {
    page: { title: "Mia Bella Tattoo", subtitle: "Tattoo & Piercing Shop in Bangkok" },
    navigation: { booking: "Booking", gallery: "Gallery" },
    home: { featured_works: "Featured Works", view_all: "View All Gallery" },
    about: {
      title: "Meet The Artist",
      description: "Mia Bella Tattoo & Piercing Shop. We prioritize cleanliness, safety, and attention to detail. Every piece is custom-designed to ensure you get a meaningful and beautiful tattoo.",
      cert_title: "Certified Professional",
      cert_desc: "Trained and certified in safety and hygiene standards for tattoo artists. Rest assured in our strict hygiene protocols."
    }
  }
};

export default function Home({ params }: { params: Promise<{ lang: 'en' | 'th' }> }) {
  const { lang } = use(params);
  // ระบุ type เป็น any ไปก่อนสำหรับ dict (หรือถ้าก่อนหน้านี้ไม่ติดแดงก็ปล่อยผ่านได้ครับ)
  const dict = (mockDict as any)[lang]; 

  // 3. สร้าง State ไว้เก็บข้อมูลรอยสักที่ดึงมาจาก Supabase
  const [tattoos, setTattoos] = useState<any[]>([]);

  // 4. สร้าง useEffect เพื่อดึงข้อมูลตอนโหลดหน้าเว็บ
  useEffect(() => {
    const fetchTattoos = async () => {
      // ดึงข้อมูลทั้งหมดจากตาราง tattoos
      const { data, error } = await supabase.from('tattoos').select('*');
      
      if (error) {
        console.error("ดึงข้อมูลพลาด:", error);
      } else if (data) {
        setTattoos(data); // เอาข้อมูลยัดใส่ State
      }
    };

    fetchTattoos();
  }, []);

  return (
    <main className={styles.main}>
      {/* ---------------- Hero Section (ใช้โค้ดเดิม) ---------------- */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.h1 className={styles.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            {dict.page.title}
          </motion.h1>
          <motion.p className={styles.subtitle} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            {dict.page.subtitle}
          </motion.p>
          <motion.div className={styles.ctaGroup} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
            <Link href="https://linktr.ee/Miaa_bella_7" target="_blank" className={styles.primaryBtn}>{dict.navigation.booking}</Link>
            <Link href={`/${lang}/gallery`} className={styles.secondaryBtn}>{dict.navigation.gallery}</Link>
          </motion.div>
        </div>
      </section>

      {/* ---------------- About Artist Section (ใช้โค้ดเดิม) ---------------- */}
      <section className={styles.aboutSection}>
        <div className={styles.aboutContainer}>
          <motion.div className={styles.aboutImageWrapper} initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className={styles.certBadge}>Certified</div>
            <img src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=600&q=80" alt="Artist Certificate" className={styles.aboutImage} />
          </motion.div>
          <motion.div className={styles.aboutContent} initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className={styles.aboutTitle}>{dict.about.title}</h2>
            <p className={styles.aboutDesc}>{dict.about.description}</p>
            <div className={styles.certBox}>
              <span className={styles.certIcon}>🏆</span>
              <div>
                <h4 className={styles.certTitle}>{dict.about.cert_title}</h4>
                <p className={styles.certDesc}>{dict.about.cert_desc}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- Featured Gallery Section ---------------- */}
      <section className={styles.featuredSection}>
        <motion.h2 className={styles.sectionTitle} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          {dict.home.featured_works}
        </motion.h2>
        
        <div className={styles.gridContainer}>
          {/* 5. เปลี่ยนจาก dict.tattoos มาลูปจาก State tattoos แทน (ดึงแค่ 6 รูปแรก) */}
          {tattoos.slice(0, 6).map((tattoo, index) => (
            <motion.div 
              key={tattoo.id} 
              className={styles.gridItem}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }} 
            >
              <img 
                src={tattoo.image_url} 
                alt={lang === 'th' ? tattoo.title_th : tattoo.title_en} 
                className={styles.featuredImage}
              />
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.6 }}>
          <Link href={`/${lang}/gallery`} className={styles.secondaryBtn}>
            {dict.home.view_all}
          </Link>
        </motion.div>
      </section>
    </main>
  );
}