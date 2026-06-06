const express = require('express');
const cors = require('cors');
const tripRoutes = require('./routes/tripRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// เปิด CORS
app.use(cors());

app.use(express.json());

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