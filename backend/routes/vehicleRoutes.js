import { Router } from "express"
import { addVehicle, availableVehicles } from "../controllers/vehicle.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = Router();

router.post("/addVehidle",authMiddleware,addVehicle)
router.get("/availableVehicles",authMiddleware,availableVehicles)

export default router;