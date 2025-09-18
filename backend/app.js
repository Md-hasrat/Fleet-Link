import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import vehcleRoutes from './routes/vehicleRoutes.js';
import bookingRoutes from './routes/booking.routes.js';
import authRoutes from './routes/auth.routes.js';


dotenv.config();

const app = express();

const port = process.env.PORT || 8080;
app.use(cors());


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/vehicle",vehcleRoutes)
app.use("/api/v1/booking",bookingRoutes)

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}).catch(err => {
    console.log(err);
});
