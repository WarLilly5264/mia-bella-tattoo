import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar";
import Footer from '../../components/Footer';
import { getDictionary } from "../../dictionaries/getDictionary"; 

const inter = Inter({ subsets: ["latin"] });


export const metadata: Metadata = {
  title: 'Mia Bella Tattoo | ร้านสักคุณภาพ',
  description: 'ร้านสัก Mia Bella Tattoo บริการออกแบบและสักลายทุกสไตล์ งานเส้น งานสีน้ำ มินิมอล โดยช่างสักมืออาชีพ',
  keywords: ['ร้านสัก', 'สักลาย', 'Tattoo', 'มินิมอล', 'รอยสัก', 'ช่างสัก'],
  openGraph: {
    title: 'Mia Bella Tattoo | ร้านสักคุณภาพ',
    description: 'บริการออกแบบและสักลายทุกสไตล์ โดยช่างสักมืออาชีพ',
    url: 'https://mia-bella-tattoo.vercel.app', // เปลี่ยนเป็น URL จริงของเก่งนะ
    siteName: 'Mia Bella Tattoo',
    images: [
      {
        url: '/profile.jpeg', // รูปที่จะโชว์เวลาแชร์ลิงก์ (ดึงจากโฟลเดอร์ public)
        width: 1200,
        height: 630,
      },
    ],
    locale: 'th_TH',
    type: 'website',
  },
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "th");

return (
    <html lang={lang}>
      <body>
        <Navbar lang={lang} dict={dict.navigation} />
        {children}
        {/* ใส่ Footer ไว้ตรงนี้ ใต้ children */}
        <Footer dict={dict} /> 
      </body>
    </html>
  );
}