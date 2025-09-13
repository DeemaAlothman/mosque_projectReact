import { useEffect, useState } from "react";
import { Mosque } from "../type/mosque";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { fetchFilteredMosques } from "../servieces/mosque.services";

const AllMosques = () => {
  const { t } = useTranslation();

  const [mosques, setMosques] = useState<Mosque[]>([]);
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [error, setError] = useState("");

  const allServices = [
    "تعليم",
    "محاضرات",
    "زواج",
    "أنشطة شبابية",
    "مساعدة اجتماعية",
  ];

  const fetchMosques = async () => {
    try {
      const token = localStorage.getItem("token") || "";
      const data = await fetchFilteredMosques(
        { name, area, services: selectedServices },
        token
      );
      setMosques(data);
      setError("");
    } catch (err) {
      setError(t("errorLoading") || "فشل في تحميل بيانات المساجد");
    }
  };

  useEffect(() => {
    fetchMosques();
  }, []); // تحميل أولي

  const handleSearch = () => fetchMosques();

  const resetFilters = () => {
    setName("");
    setArea("");
    setSelectedServices([]);
    setError("");
    fetchMosques();
  };

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center text-green-900 dark:text-green-300 mb-6">
        🕌 {t("mosques")}
      </h1>

      {/* ✅ فلاتر البحث */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-10 space-y-4">
        <input
          type="text"
          placeholder={t("searchByName")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
        />
        <input
          type="text"
          placeholder={t("searchByArea")}
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
        />

        <div>
          <p className="font-medium mb-2">{t("services")}:</p>
          <div className="flex flex-wrap gap-4">
            {allServices.map((service) => (
              <label key={service} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedServices.includes(service)}
                  onChange={() => toggleService(service)}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-4 mt-4">
          <button
            onClick={handleSearch}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            {t("search")}
          </button>
          <button
            onClick={resetFilters}
            className="bg-gray-300 dark:bg-gray-600 text-black dark:text-white px-4 py-2 rounded"
          >
            {t("reset")}
          </button>
        </div>
      </div>

      {/* ✅ النتائج */}
      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {mosques.map((mosque) => (
          <div
            key={mosque.mosque_id}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition transform hover:scale-105"
          >
            <img
              src={
                mosque.mosque_images && mosque.mosque_images.length > 0
                  ? mosque.mosque_images[0].image_url
                  : "https://source.unsplash.com/400x250/?mosque"
              }
              alt={mosque.name_mosque}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold text-green-700 dark:text-green-300 mb-2">
                {mosque.name_mosque}
              </h2>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                📍 {mosque.address}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                📞 {mosque.phone_number}
              </p>
              <Link
                to={`/mosques/${mosque.mosque_id}`}
                className="inline-block mt-3 text-green-600 font-medium hover:underline"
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

export default AllMosques;

