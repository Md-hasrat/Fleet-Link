import { Router } from "express"
import { createBooking } from "../controllers/booking.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.post("/bookVehicles",authMiddleware,createBooking)

export default router;