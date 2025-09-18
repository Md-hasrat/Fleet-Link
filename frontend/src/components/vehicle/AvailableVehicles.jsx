import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

export default function AvailableVehicles() {
  const [filters, setFilters] = useState({
    fromPincode: "",
    toPincode: "",
    capacityRequired: "",
    startTime: "",
  });
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const searchVehicles = async (e) => {
    e.preventDefault();
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await axiosInstance.get(`/vehicle/availableVehicles?${query}`);
      setVehicles(res.data.data);
      setMessage("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error fetching vehicles");
    }
  };

  const handleBook = (vehicle) => {
    navigate("/customer/book", { state: { vehicle, filters } });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center">Search Available Vehicles</h2>

      <form onSubmit={searchVehicles} className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="fromPincode"
          placeholder="From Pincode"
          value={filters.fromPincode}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="toPincode"
          placeholder="To Pincode"
          value={filters.toPincode}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="capacityRequired"
          placeholder="Capacity Required (Kg)"
          value={filters.capacityRequired}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="datetime-local"
          name="startTime"
          value={filters.startTime}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="col-span-2 bg-green-600 text-white py-2 rounded-xl"
        >
          Search
        </button>
      </form>

      {message && <p className="mt-4 text-center text-sm text-red-500">{message}</p>}

      {vehicles.length > 0 && (
        <ul className="mt-6 space-y-3">
          {vehicles.map((v) => (
            <li
              key={v._id}
              className="p-4 border rounded flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold">{v.name}</h3>
                <p>Capacity: {v.capacityKg} Kg</p>
                <p>Tyres: {v.tyres}</p>
                <p>Ride Duration: {v.estimatedRideDurationHours} hrs</p>
              </div>
              <button
                onClick={() => handleBook(v)}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Book
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
