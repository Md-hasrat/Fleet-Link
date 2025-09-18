import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Vehicle from "../models/Vehicle.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendErrorResponse, sendSuccessResponse } from "../utils/responseHandler.js";


export const createBooking = asyncHandler(async (req, res) => {
  // Role check
  if (!req.user || req.user.role !== "customer") {
    return sendErrorResponse(res, "Access denied: Customers only", 403);
  }

  const { vehicleId, fromPincode, toPincode, startTime } = req.body;
  const customerId = req.user.userId;

  // Validate
  if (!vehicleId || !fromPincode || !toPincode || !startTime) {
    return sendErrorResponse(res, "All fields are required", 400);
  }

  // Find vehicle by either _id or custom vehicleId
  let vehicle = null;
  if (mongoose.Types.ObjectId.isValid(vehicleId)) {
    vehicle = await Vehicle.findById(vehicleId);
  }
  if (!vehicle) {
    vehicle = await Vehicle.findOne({ vehicleId });
  }

  if (!vehicle) {
    return sendErrorResponse(res, "Vehicle not found", 404);
  }

  // Estimate ride duration
  const estimatedHours = Math.abs(parseInt(toPincode) - parseInt(fromPincode)) % 24;
  const start = new Date(startTime);
  const endTime = new Date(start.getTime() + estimatedHours * 3600000);

  // Check overlapping bookings
  const conflict = await Booking.findOne({
    vehicleId: vehicle._id,
    startTime: { $lt: endTime },
    endTime: { $gt: start }
  });

  if (conflict) {
    return sendErrorResponse(res, "Vehicle already booked in this slot", 409);
  }

  // Create booking
  const booking = new Booking({
    vehicleId: vehicle._id,
    fromPincode,
    toPincode,
    startTime: start,
    endTime,
    customerId
  });

  await booking.save();

  return sendSuccessResponse(res, booking, "Booking created successfully", 201);
});
