import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

export default function BookVehicle() {
  const location = useLocation();
  const navigate = useNavigate();

  const { vehicle, filters } = location.state || {};
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (!vehicle || !filters) {
    return (
      <p className="text-center mt-10 text-red-500">
        Vehicle or filters not found. Go back and select a vehicle.
      </p>
    );
  }

  const handleBooking = async () => {
    setLoading(true);
    setMessage("");
    try {
      const payload = {
        vehicleId: vehicle._id,
        fromPincode: filters.fromPincode,
        toPincode: filters.toPincode,
        startTime: filters.startTime,
      };

      const res = await axiosInstance.post("/booking/bookVehicles", payload);
      setMessage("Booking successful! Booking ID: " + res.data.data.bookingId);

      // Optional: navigate to booking list or confirmation page
      setTimeout(() => navigate("/customer/search"), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center">Book Vehicle</h2>

      <div className="space-y-2 mb-4">
        <p><strong>Vehicle:</strong> {vehicle.name}</p>
        <p><strong>Capacity:</strong> {vehicle.capacityKg} Kg</p>
        <p><strong>Tyres:</strong> {vehicle.tyres}</p>
        <p><strong>From:</strong> {filters.fromPincode}</p>
        <p><strong>To:</strong> {filters.toPincode}</p>
        <p><strong>Start Time:</strong> {new Date(filters.startTime).toLocaleString()}</p>
      </div>

      <button
        onClick={handleBooking}
        disabled={loading}
        className={`w-full py-2 rounded text-white ${
          loading ? "bg-gray-400" : "bg-blue-600"
        }`}
      >
        {loading ? "Booking..." : "Confirm Booking"}
      </button>

      {message && <p className="mt-3 text-center text-sm">{message}</p>}
    </div>
  );
}
