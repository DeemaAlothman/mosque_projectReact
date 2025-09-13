import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <Outlet /> {/* ✅ بدون Navbar */}
    </main>
  );
};

export default AuthLayout;
