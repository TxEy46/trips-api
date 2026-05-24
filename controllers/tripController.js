const supabase = require('../config/db');

// 1. ดึงข้อมูลทริปทั้งหมด (GET ALL)
exports.getAllTrips = async (req, res) => {
    try {
        // ใช้คำสั่งของ Supabase ดึงข้อมูลจากตาราง trips
        const { data, error } = await supabase
            .from('trips')
            .select('*')
            .order('idx', { ascending: true }); // เรียงตาม idx จากน้อยไปมาก

        if (error) throw error;

        res.json(data);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// 2. ดึงข้อมูลตาม Idx (GET BY ID)
exports.getTripById = async (req, res) => {
    try {
        const { idx } = req.params;
        
        const { data, error } = await supabase
            .from('trips')
            .select('*')
            .eq('idx', idx) // คล้าย ๆ WHERE idx = ?
            .single();      // เอามาแค่ก้อนเดียว ไม่เอามาเป็น Array

        if (error) {
            // ถ้าไม่พบข้อมูล Supabase จะส่งโค้ด PGRST116 กลับมา
            if (error.code === 'PGRST116') {
                return res.status(404).json({ success: false, message: 'ไม่พบข้อมูลทริปนี้' });
            }
            throw error;
        }

        res.json(data);
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// 3. เพิ่มข้อมูล (POST)
exports.createTrip = async (req, res) => {
    try {
        const { idx, name, country, detail, url } = req.body;

        const { data, error } = await supabase
            .from('trips')
            .insert([{ idx, name, country, detail, url }])
            .select();

        if (error) throw error;

        res.status(201).json({ success: true, message: 'เพิ่มข้อมูลสำเร็จ', data: data });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// 4. ลบข้อมูล (DELETE)
exports.deleteTrip = async (req, res) => {
    try {
        const { idx } = req.params;

        const { error } = await supabase
            .from('trips')
            .delete()
            .eq('idx', idx);

        if (error) throw error;

        res.json({ success: true, message: `ลบข้อมูลรหัส ${idx} เรียบร้อยแล้ว` });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};