"use client";

import { use, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './gallery.module.css';
// Import supabase เข้ามา (ถ้าระบุ Path ผิด ลองแก้ ../ ให้ตรงกับโฟลเดอร์ utils นะครับ)
import { supabase } from '../../../utils/supabase';

const mockDict = {
  th: {
    gallery_page: {
      title: "ผลงานของเรา",
      description: "รวมผลงานรอยสักทั้งหมดจาก Mia Bella Tattoo"
    }
  },
  en: {
    gallery_page: {
      title: "Our Gallery",
      description: "All tattoo works from Mia Bella Tattoo"
    }
  }
};

export default function GalleryPage({ params }: { params: Promise<{ lang: 'en' | 'th' }> }) {
  const { lang } = use(params);
  const dict = (mockDict as any)[lang];

  // State เก็บข้อมูลรอยสักทั้งหมดจาก DB
  const [tattoos, setTattoos] = useState<any[]>([]);
  // State เก็บข้อมูลรอยสักที่ถูกคลิกดูรูปใหญ่
  const [selectedTattoo, setSelectedTattoo] = useState<any | null>(null);

  // ดึงข้อมูลตอนโหลดหน้าเว็บ
  useEffect(() => {
    const fetchTattoos = async () => {
      const { data, error } = await supabase.from('tattoos').select('*');
      if (error) {
        console.error("ดึงข้อมูลพลาด:", error);
      } else if (data) {
        setTattoos(data);
      }
    };

    fetchTattoos();
  }, []);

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
        {/* ลูปข้อมูลจากตาราง tattoos */}
        {tattoos.map((tattoo, index) => (
          <motion.div 
            key={tattoo.id} 
            className={styles.imageCard}
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -50px 0px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
            onClick={() => setSelectedTattoo(tattoo)}
          >
            <img 
              src={tattoo.image_url} 
              alt={lang === 'th' ? tattoo.title_th : tattoo.title_en} 
              className={styles.image}
            />
            <div className={styles.overlay}>
              {/* เลือกโชว์ชื่อลายตามภาษาที่เลือก */}
              <span className={styles.overlayTitle}>
                {lang === 'th' ? tattoo.title_th : tattoo.title_en}
              </span>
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
                src={selectedTattoo.image_url}
                alt={lang === 'th' ? selectedTattoo.title_th : selectedTattoo.title_en}
                className={styles.modalImage}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ duration: 0.3 }}
              />
              
              <motion.div 
                className={styles.modalInfo}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                {/* เลือกโชว์เนื้อหาใน Modal ตามภาษา */}
                <h3>{lang === 'th' ? selectedTattoo.title_th : selectedTattoo.title_en}</h3>
                <p>{lang === 'th' ? selectedTattoo.desc_th : selectedTattoo.desc_en}</p>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}