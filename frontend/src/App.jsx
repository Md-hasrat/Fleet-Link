import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/auth/Registration";
import Login from "./components/auth/Login";
import AddVehicle from "./components/vehicle/AddVehicle";
import AvailableVehicles from "./components/vehicle/AvailableVehicles";
import BookVehicle from "./components/booking/BookVehicle";


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 p-6">
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/admin/add-vehicle" element={<AddVehicle />} />
          <Route path="/customer/search" element={<AvailableVehicles />} />
          <Route path="/customer/book" element={<BookVehicle />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
