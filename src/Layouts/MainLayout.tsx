import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <>
      <Navbar /> {/* ✅ يظهر في كل الصفحات العامة */}
      <main className="p-4">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
