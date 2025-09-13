import { Navigate, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "./Layouts/MainLayout";
import AuthLayout from "./Layouts/AuthLayout";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import AllMosques from "./pages/AllMosques";
import Profile from "./pages/Profile";
import MosqueDetails from "./pages/MosqueDetails";
import HistoricalMosques from "./pages/HistoricalMosques";

// Admin Pages
import AdminLayout from "./admin/AdminLayout";
import AdminMosqueList from "./admin/AdminMosqueList";
import AddMosque from "./admin/AddMosque";
import AdminMosqueForm from "./admin/AdminMosqueForm";

// Route Guard
import PrivateRoute from "./routes/PrivateRoute";

const App = () => {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <Routes>
        {/* 🔐 Layout بدون Navbar */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* 🔐 Layout مع Navbar */}
        <Route element={<MainLayout />}>
          {/* الصفحة الرئيسية توجّه بناءً على حالة الدخول */}
          <Route
            path="/"
            element={
              <Navigate
                to={localStorage.getItem("token") ? "/profile" : "/register"}
              />
            }
          />

          <Route path="/mosques" element={<AllMosques />} />
          <Route path="/mosques/:id" element={<MosqueDetails />} />
          <Route path="/historical" element={<HistoricalMosques />} />

          {/* صفحة الملف الشخصي محمية */}
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />

          {/* 🔐 لوحة الإدارة كاملة محمية */}
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<AdminMosqueList />} />
            <Route path="add" element={<AddMosque />} />
            <Route path="edit/:id" element={<AdminMosqueForm />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
};

export default App;
