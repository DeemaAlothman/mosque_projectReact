import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { availableLanguages } from "../i18nLanguages";
import { useThemeStore } from "../store/useThemeStore";
import { useAuthStore } from "../store/useAuthStore";

const languageNames: Record<string, string> = {
  en: "English",
  ar: "العربية",
  fr: "Français",
  de: "Deutsch",
  tr: "Türkçe",
};

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const token = useAuthStore((state) => state.token);
  const clearToken = useAuthStore((state) => state.clearToken);
  const navigate = useNavigate();

  const handleLogout = () => {
    clearToken();
    navigate("/login");
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 text-black dark:text-white">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* شعار المشروع */}
        <Link
          to="/"
          className="text-2xl font-bold text-green-600 dark:text-white tracking-wide"
        >
          🕌 {t("mosqueGuide") || "دليل المساجد"}
        </Link>

        <nav className="flex items-center space-x-4">
          <Link
            to="/mosques"
            className="text-gray-700 dark:text-white font-medium hover:text-green-600 transition"
          >
            {t("mosques")}
          </Link>

          <Link
            to="/historical"
            className="text-gray-700 dark:text-white font-medium hover:text-yellow-500 transition"
          >
            {t("historicalMosques")}
          </Link>
          {token && (
            <Link
              to="/profile"
              className="text-gray-700 dark:text-white font-medium hover:text-green-600 transition"
            >
              {t("profile")}
            </Link>
          )}
          <Link
            to="/admin"
            className="text-gray-700 dark:text-white font-medium hover:text-green-600 transition"
          >
            {t("adminPanel") || "لوحة التحكم"}
          </Link>

          {!token ? (
            <Link
              to="/login"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              {t("login")}
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="text-gray-700 dark:text-white font-medium hover:text-green-600 transition"
            >
              {t("logout")}
            </button>
          )}

          {/* اختيار اللغة */}
          <select
            value={i18n.language}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className="px-2 py-1 border rounded dark:bg-gray-700 dark:text-white"
          >
            {availableLanguages.map((lng) => (
              <option key={lng} value={lng}>
                {languageNames[lng] || lng.toUpperCase()}
              </option>
            ))}
          </select>

          {/* زر تغيير الثيم */}
          <button
            onClick={toggleTheme}
            className="px-3 py-1 border rounded dark:border-white"
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
