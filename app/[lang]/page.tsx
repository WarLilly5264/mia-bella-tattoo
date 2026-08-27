"use client";

import Link from 'next/link';
import { motion } from 'framer-motion'; 
import { use, useState } from 'react'; // นำเข้า use และ useState
import styles from './page.module.css';

// 1. นำข้อมูลจำลองชุดเดียวกับหน้า Gallery มาใช้
const mockDict = {
  th: {
    page: { title: "Mia Bella Tattoo", subtitle: "Tattoo & Piercing Shop in Bangkok" },
    navigation: { booking: "จองคิว", gallery: "ผลงาน" },
    home: { featured_works: "ผลงานเด่นของเรา", view_all: "ดูผลงานทั้งหมด" },
    tattoos: [
      { id: 1, title: "เข็มทิศและวาฬ", desc: "สื่อถึงการเดินทางอย่างมีอิสระ แต่ไม่เคยหลงทางจากเป้าหมาย" },
      { id: 2, title: "ค้างคาวรัตติกาล", desc: "สัญลักษณ์ของการเกิดใหม่ และความสามารถในการมองเห็นความจริงในความมืด" },
      { id: 3, title: "สมอเรือแห่งความหวัง", desc: "ความมั่นคง ความแน่วแน่ และเป็นที่พึ่งพิงทางจิตใจในยามพายุโหมกระหน่ำ" },
      { id: 4, title: "น้องหมาเพื่อนรัก", desc: "รอยสัก Portrait เพื่อเป็นความทรงจำถึงเพื่อนแท้ที่ซื่อสัตย์ที่สุด" },
      { id: 5, title: "ดอกไม้และผีเสื้อ", desc: "ความงามที่เติบโตผ่านความเจ็บปวด และการเปลี่ยนแปลงไปสู่สิ่งที่ดีกว่า" },
      { id: 6, title: "Geometric นกฮูก", desc: "สติปัญญา ความรอบรู้ และวิสัยทัศน์ที่กว้างไกล" }
    ]
  },
  en: {
    page: { title: "Mia Bella Tattoo", subtitle: "Tattoo & Piercing Shop in Bangkok" },
    navigation: { booking: "Booking", gallery: "Gallery" },
    home: { featured_works: "Featured Works", view_all: "View All Gallery" },
    tattoos: [
      { id: 1, title: "Compass & Whale", desc: "Represents free-spirited travel without ever losing sight of one's goals." },
      { id: 2, title: "Night Bat", desc: "A symbol of rebirth and the ability to see truth in the darkness." },
      { id: 3, title: "Anchor of Hope", desc: "Stability, determination, and an emotional anchor during life's storms." },
      { id: 4, title: "Beloved Dog", desc: "A portrait tattoo in memory of the most loyal and true friend." },
      { id: 5, title: "Flower & Butterfly", desc: "Beauty growing through pain, and transforming into something better." },
      { id: 6, title: "Geometric Owl", desc: "Wisdom, knowledge, and a broad, far-reaching vision." }
    ]
  }
};

export default function Home({ params }: { params: Promise<{ lang: 'en' | 'th' }> }) {
  const { lang } = use(params);
  const dict = mockDict[lang];

  return (
    <main className={styles.main}>
      {/* ---------------- Hero Section ---------------- */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}  
            transition={{ duration: 0.8 }}   
          >
            {dict.page.title}
          </motion.h1>

          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }} 
          >
            {dict.page.subtitle}
          </motion.p>
          
          <motion.div 
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }} 
          >
            <Link href="https://linktr.ee/Miaa_bella_7" target="_blank" className={styles.primaryBtn}>
              {dict.navigation.booking}
            </Link>
            <Link href={`/${lang}/gallery`} className={styles.secondaryBtn}>
              {dict.navigation.gallery}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ---------------- Featured Gallery Section ---------------- */}
      <section className={styles.featuredSection}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}          
          transition={{ duration: 0.6 }}
        >
          {dict.home.featured_works}
        </motion.h2>
        
        <div className={styles.gridContainer}>
          {/* 2. เปลี่ยนมาลูปข้อมูลรอยสักจำลอง 6 รูปแรก */}
          {dict.tattoos.slice(0, 6).map((tattoo, index) => (
            <motion.div 
              key={tattoo.id} 
              className={styles.gridItem}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }} 
            >
              {/* 3. ดึงรูปจำลองมาใส่แทนสีพื้นดำ */}
              <img 
                src={`https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=500&q=80&sig=${tattoo.id}`} 
                alt={tattoo.title} 
                className={styles.featuredImage}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link href={`/${lang}/gallery`} className={styles.secondaryBtn}>
            {dict.home.view_all}
          </Link>
        </motion.div>
      </section>
    </main>
  );
}