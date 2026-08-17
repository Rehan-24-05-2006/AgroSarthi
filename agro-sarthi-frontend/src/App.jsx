import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DiseaseDetection from "./pages/DiseaseDetection";
import CropRecommendation from "./pages/CropRecommendation";
import Weather from "./pages/Weather";
import Profile from "./pages/Profile";
import CropRoadmap from "./pages/CropRoadmap";
import ProtectedRoute from "./pages/ProtectedRoute";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* <Route path="/" element={<ProtectedRoute />}> */}

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/disease-detection" element={<DiseaseDetection />} />

        <Route path="/crop-recommendation" element={<CropRecommendation />} />

        <Route path="/weather" element={<Weather />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/crop-roadmap" element={<CropRoadmap />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;