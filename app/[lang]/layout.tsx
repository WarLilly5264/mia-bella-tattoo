import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer"; // 1. Import Footer เข้ามา
import { getDictionary } from "../../dictionaries/getDictionary"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tattoo Studio",
  description: "ร้านสักที่เจ๋งที่สุด",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: 'en' | 'th' }>;
}>) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang}>
      <body className={inter.className}>
        <Navbar lang={lang} dict={dict.navigation} />
        
        {/* เนื้อหาหลักของหน้าเว็บ */}
        {children} 
        
        {/* 2. วาง Footer ไว้ล่างสุด และส่งคำแปลหมวด footer ไปให้ */}
        <Footer lang={lang} dict={dict.footer} />
      </body>
    </html>
  );
}