import mongoose from "mongoose";
import { generateCustomId } from "../middlewares/generateCustom.js";

const vehicleSchema = new mongoose.Schema(
  {
    vehicleId: { 
        type: String, 
        unique: true 
    },
    name: { 
        type: String, 
        required: true 
    },
    capacityKg: { 
        type: Number, 
        required: true 
    },
    tyres: { 
        type: Number, required: true 
    }
  },
  { timestamps: true }
);



// Auto-generate vehicleId before saving
vehicleSchema.pre("save", async function (next) {
  if (!this.vehicleId) {
    this.vehicleId = await generateCustomId("Vehicle", "VEH");
  }
  next();
});

export default mongoose.model("Vehicle", vehicleSchema);
