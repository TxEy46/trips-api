const { createClient } = require('@supabase/supabase-js');

// แนะนำให้ดึงจาก .env หรือจะเอามาแปะตรง ๆ เลยสำหรับโปรเจกต์ทำเล่น ๆ ครับ
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://tmzdnyponwqazrjnrxtz.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'sb_publishable_ejiXLS54kSJP_abY9McyCw_H98EpnAm';

// สร้างตัวเชื่อมต่อ (Client)
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ส่งออกตัวแปร supabase ไปใช้งานที่อื่น
module.exports = supabase;