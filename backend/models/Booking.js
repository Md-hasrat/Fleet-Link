import mongoose from "mongoose";
import { generateCustomId } from "../middlewares/generateCustom.js";

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { 
        type: String, 
        unique: true 
    },
    vehicleId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Vehicle", 
        required: true 
    },
    fromPincode: { 
        type: String, 
        required: true 
    },
    toPincode: { 
        type: String, 
        required: true 
    },
    startTime: { 
        type: Date, 
        required: true 
    },
    endTime: { 
        type: Date, 
        required: true 
    },
    customerId: { 
        type: String, 
        required: true 
    }
  },
  { timestamps: true }
);

// Auto-generate bookingId before saving
bookingSchema.pre("save", async function (next) {
  if (!this.bookingId) {
    this.bookingId = await generateCustomId("Booking", "BOOK");
  }
  next();
});

export default mongoose.model("Booking", bookingSchema);
