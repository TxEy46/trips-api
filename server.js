const express = require('express');
const tripRoutes = require('./routes/tripRoutes');

const app = express();
// เปลี่ยนจาก const PORT = 5000; เป็นแบบนี้:
const PORT = process.env.PORT || 5000;

app.use(express.json());

// เรียกใช้งาน Routes ที่แยกไว้
app.use('/trips', tripRoutes);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Travel API",
        status: "Server is running smoothly",
        endpoints: {
            getAllTrips: "/trips",
            getTripById: "/trips/:idx"
        }
    });
});



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});