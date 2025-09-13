import { useEffect, useState } from "react";
import axios from "axios";
import { Mosque } from "../type/mosque";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { fetchHistoricalMosques } from "../servieces/mosque.services";

const HistoricalMosques = () => {
  const [mosques, setMosques] = useState<Mosque[]>([]);
  const [error, setError] = useState("");
  const { t } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await fetchHistoricalMosques();
        setMosques(data);
      } catch (err) {
        setError(t("errorLoading") || "فشل في تحميل البيانات");
      }
    };
    fetch();
  }, [t]);
  

  return (
    <div className="container mx-auto px-4 py-10">
      {/* 🔙 زر العودة */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-black dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition"
      >
        ← {t("backToAllMosques")}
      </button>

      <h1 className="text-3xl font-bold text-center text-yellow-800 dark:text-yellow-300 mb-10">
        🏛️ {t("historicalMosques")}
      </h1>

      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {mosques.map((mosque) => (
          <div
            key={mosque.mosque_id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
          >
            <img
              src={
                mosque.mosque_images?.[0]?.image_url ||
                "https://source.unsplash.com/400x250/?mosque"
              }
              alt={mosque.name_mosque}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-yellow-700 dark:text-yellow-300 mb-2">
                {mosque.name_mosque}
              </h2>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                📍 {mosque.address}
              </p>
              <Link
                to={`/mosques/${mosque.mosque_id}`}
                className="inline-block mt-3 text-yellow-600 hover:underline"
              >
                {t("details")} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoricalMosques;
