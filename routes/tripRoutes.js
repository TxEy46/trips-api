const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');

// จับคู่พาร์ท URL กับฟังก์ชันใน Controller
router.get('/', tripController.getAllTrips);       // วิ่งไปที่ GET /api/trips
router.get('/:idx', tripController.getTripById);   // วิ่งไปที่ GET /api/trips/14
// เพิ่มข้อมูล (POST ไปที่ http://localhost:5000/trips)
router.post('/', tripController.createTrip);

// ลบข้อมูล (DELETE ไปที่ http://localhost:5000/trips/14)
router.delete('/:idx', tripController.deleteTrip);

module.exports = router;