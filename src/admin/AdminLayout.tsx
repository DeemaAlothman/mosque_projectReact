import { Outlet, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useTranslation } from "react-i18next";

const AdminLayout = () => {
  const token = useAuthStore((state) => state.token);
  const { t } = useTranslation();

  if (!token) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
      <header className="bg-green-700 text-white p-4 text-center font-bold text-xl">
        {t("adminPanel")}
      </header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
