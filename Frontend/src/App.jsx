import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PortfolioHome from "./pages/PortfolioHome";
import AdminDashboard from "./pages/AdminDashboard";

const SECRET_ROUTE = import.meta.env.VITE_SECRET_DASHBOARD_PATH || "/owner-vault-94x7k2";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path={SECRET_ROUTE} element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}