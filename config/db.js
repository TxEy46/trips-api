const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',       // หรือ IP ของโฮสต์ฐานข้อมูลของคุณ
    user: 'game_shop',            // Username ของฐานข้อมูล
    password: '1', // Password ของฐานข้อมูล
    database: 'trips' // ชื่อฐานข้อมูลที่สร้างตารางไว้
});

db.connect((err) => {
    if (err) console.error('DB Connection Error:', err.message);
    else console.log('Connected to MySQL Database!');
});

module.exports = db;