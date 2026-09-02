import { redirect } from 'next/navigation';

export default function RootPage() {
  // ตั้งให้เด้งไปหน้าภาษาไทย (/th) เป็นค่าเริ่มต้น
  redirect('/en'); 
}