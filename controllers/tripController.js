const db = require('../config/db');

// ดึงข้อมูลทริปทั้งหมด
exports.getAllTrips = (req, res) => {
    const sql = 'SELECT * FROM trips';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        res.json(results);
    });
};

// ดึงข้อมูลทริปตาม ID
exports.getTripById = (req, res) => {
    const { idx } = req.params;
    const sql = 'SELECT * FROM trips WHERE idx = ?';
    db.query(sql, [idx], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        if (result.length === 0) {
            return res.status(404).json({ success: false, message: 'ไม่พบข้อมูล' });
        }
        res.json(result);
    });
};

// 1. ฟังก์ชันสำหรับ "เพิ่ม" ข้อมูล (Create)
exports.createTrip = (req, res) => {
    const { idx, name, country, detail, url } = req.body;

    // ตรวจสอบข้อมูลเบื้องต้นว่าส่งมาครบไหม
    if (!idx || !name || !country) {
        return res.status(400).json({ success: false, message: 'กรุณากรอกข้อมูล idx, name และ country ให้ครบถ้วน' });
    }

    const sql = 'INSERT INTO trips (idx, name, country, detail, url) VALUES (?, ?, ?, ?, ?)';
    
    db.query(sql, [idx, name, country, detail, url], (err, result) => {
        if (err) {
            // หาก idx ซ้ำ จะฟ้อง Error กลับไป
            return res.status(500).json({ success: false, message: 'ไม่สามารถเพิ่มข้อมูลได้', error: err.message });
        }
        res.status(201).json({ 
            success: true, 
            message: 'เพิ่มข้อมูลทริปเรียบร้อยแล้ว!',
            data: { idx, name, country, detail, url }
        });
    });
};


// 2. ฟังก์ชันสำหรับ "ลบ" ข้อมูล (Delete)
exports.deleteTrip = (req, res) => {
    const { idx } = req.params;

    const sql = 'DELETE FROM trips WHERE idx = ?';

    db.query(sql, [idx], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการลบข้อมูล', error: err.message });
        }
        
        // เช็กว่ามีข้อมูลถูกลบจริงไหม (ถ้าไม่มี idx นั้นในระบบ affectedRows จะเป็น 0)
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: `ไม่พบข้อมูลทริปรหัส idx: ${idx} ในระบบ` });
        }

        res.json({ 
            success: true, 
            message: `ลบข้อมูลทริพ รหัส idx: ${idx} เรียบร้อยแล้ว` 
        });
    });
};