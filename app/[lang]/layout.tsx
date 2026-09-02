import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar";
import Footer from '../../components/Footer';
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