"use client";

import { use, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './gallery.module.css';

// 1. เพิ่ม Mock Data รอยสักพร้อมความหมาย 2 ภาษา
const mockDict = {
  th: {
    gallery_page: {
      title: "ผลงานของเรา",
      description: "รวมผลงานรอยสักทั้งหมดจาก Mia Bella Tattoo"
    },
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
    gallery_page: {
      title: "Our Gallery",
      description: "All tattoo works from Mia Bella Tattoo"
    },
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

// กำหนด Type สำหรับรอยสัก
type Tattoo = { id: number; title: string; desc: string };

export default function GalleryPage({ params }: { params: Promise<{ lang: 'en' | 'th' }> }) {
  const { lang } = use(params);
  const dict = mockDict[lang];

  // 2. เปลี่ยน State ให้เก็บข้อมูลรอยสักทั้งก้อนแทนแค่ตัวเลข
  const [selectedTattoo, setSelectedTattoo] = useState<Tattoo | null>(null);

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {dict.gallery_page.title}
        </motion.h1>
        
        <motion.p 
          className={styles.description}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {dict.gallery_page.description}
        </motion.p>
      </div>

      <div className={styles.galleryGrid}>
        {/* 3. ลูปข้อมูลรอยสักจาก dict.tattoos */}
        {dict.tattoos.map((tattoo, index) => (
          <motion.div 
            key={tattoo.id} 
            className={styles.imageCard}
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -50px 0px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
            onClick={() => setSelectedTattoo(tattoo)} // เซ็ตข้อมูลเมื่อถูกคลิก
          >
            <img 
              src={`https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=500&q=80&sig=${tattoo.id}`} 
              alt={tattoo.title} 
              className={styles.image}
            />
            {/* โชว์ชื่อลายตอนเอาเมาส์ชี้ */}
            <div className={styles.overlay}>
              <span className={styles.overlayTitle}>{tattoo.title}</span>
              <span className={styles.overlayBtn}>View Detail</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ---------------- Modal (Lightbox) ---------------- */}
      <AnimatePresence>
        {selectedTattoo && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTattoo(null)}
          >
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeBtn} onClick={() => setSelectedTattoo(null)}>✕</button>
              
              <motion.img 
                src={`https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=800&q=80&sig=${selectedTattoo.id}`}
                alt={selectedTattoo.title}
                className={styles.modalImage}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* 4. กล่องข้อความแสดงความหมายใต้รูป */}
              <motion.div 
                className={styles.modalInfo}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <h3>{selectedTattoo.title}</h3>
                <p>{selectedTattoo.desc}</p>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}