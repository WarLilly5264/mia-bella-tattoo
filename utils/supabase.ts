import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// เพิ่ม 2 บรรทัดนี้เพื่อเช็คว่าค่ามาจริงไหม
console.log("Supabase URL:", supabaseUrl);
console.log("Supabase Key:", supabaseKey ? "มีค่า Key แล้ว" : "Key หาย!");

export const supabase = createClient(supabaseUrl, supabaseKey)