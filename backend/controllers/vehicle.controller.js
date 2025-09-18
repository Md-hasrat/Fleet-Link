import Booking from "../models/Booking.js";
import Vehicle from "../models/Vehicle.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendErrorResponse, sendSuccessResponse } from "../utils/responseHandler.js";
import { estimatedRideDurationHours } from "../utils/timeUtils.js";

export const addVehicle = asyncHandler(async (req, res) => {
  const { name, capacityKg, tyres } = req.body;

  // Check if user is admin
  if (!req.user || req.user.role !== "admin") {
    return sendErrorResponse(res, "Access denied: Admins only", 403);
  }

  // Basic validation
  if (!name || !capacityKg || !tyres) {
    return sendErrorResponse(res, "All fields are required", 400);
  }

  // Create new vehicle
  const vehicle = new Vehicle({ name, capacityKg, tyres });
  await vehicle.save();

  return sendSuccessResponse(res, vehicle, "Vehicle added successfully", 201);
});

// Get available vehicles
// export const availableVehicles = asyncHandler(async (req, res) => {
//     let { capacityRequired, fromPincode, toPincode, startTime } = req.query;

//     if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
//         return res.status(400).json({ error: "Missing query parameters" });
//     }

//     capacityRequired = Number(capacityRequired);
//     if (isNaN(capacityRequired)) return res.status(400).json({ error: "Invalid capacityRequired" });

//     const duration = estimatedRideDurationHours(fromPincode, toPincode);
//     const start = new Date(startTime);
//     const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

//     // Find candidate vehicles by capacity
//     const candidates = await Vehicle.find({ capacityKg: { $gte: capacityRequired } });

//     // Check availability
//     const available = [];
//     for (const v of candidates) {
//         const conflicts = await Booking.find({
//             vehicleId: v._id,
//             startTime: { $lt: end },
//             endTime: { $gt: start }
//         });

//         if (!conflicts.length) {
//             available.push({ ...v.toObject(), estimatedRideDurationHours: duration });
//         }
//     }

//     return sendSuccessResponse(res, available, "Available vehicles fetched successfully");
// });

export const availableVehicles = asyncHandler(async (req, res) => {
  // Role check
  if (req.user.role !== "customer") {
    return sendErrorResponse(res, "Unauthorized: Customers only", 403);
  }

  let { capacityRequired, fromPincode, toPincode, startTime } = req.query;

  // Validate query parameters
  if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
    return sendErrorResponse(res, "Missing query parameters", 400);
  }

  // Convert capacityRequired
  capacityRequired = Number(capacityRequired);
  if (isNaN(capacityRequired) || capacityRequired <= 0) {
    return sendErrorResponse(res, "Invalid capacityRequired", 400);
  }

  // Decode and sanitize startTime
  startTime = decodeURIComponent(startTime).trim();
  console.log("📌 Raw startTime received:", req.query.startTime);
  console.log("📌 Decoded startTime:", startTime);

  const start = new Date(startTime);

  if (isNaN(start.getTime())) {
    return sendErrorResponse(
      res,
      "Invalid startTime format. Use ISO 8601 format (e.g., 2025-09-20T08:00:00Z)",
      400
    );
  }

  // Calculate endTime
  const duration = estimatedRideDurationHours(fromPincode, toPincode);
  const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

  // Find vehicles meeting capacity
  const candidateVehicles = await Vehicle.find({
    capacityKg: { $gte: capacityRequired },
  });

  const available = [];

  // Check for booking conflicts
  for (const vehicle of candidateVehicles) {
    const conflicts = await Booking.find({
      vehicleId: vehicle._id,
      startTime: { $lt: end },
      endTime: { $gt: start },
    });

    if (conflicts.length === 0) {
      available.push({
        ...vehicle.toObject(),
        estimatedRideDurationHours: duration,
      });
    }
  }

  return sendSuccessResponse(res, available, "Available vehicles fetched successfully");
});

