import { useEffect, useState } from "react";
import axios from "axios";
import { Mosque } from "../type/mosque";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { fetchAllMosques, deleteMosqueById } from "../servieces/mosque.services";


const AdminMosqueList = () => {
  const [mosques, setMosques] = useState<Mosque[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();

  const fetchMosques = async () => {
    try {
      const mosques = await fetchAllMosques();
      setMosques(mosques);
      setError("");
    } catch {
      setError(t("errorLoadingMosques"));
    }
  };
  
  const handleDelete = async (id: number) => {
    const confirm = window.confirm(t("areYouSureToDelete"));
    if (!confirm) return;

    try {
      await deleteMosqueById(id);
      setMosques((prev) => prev.filter((m) => m.mosque_id !== id));
      setMessage(t("deleteSuccess"));
      setError("");
    } catch {
      setError(t("deleteFailed"));
      setMessage("");
    }
  };
  
  useEffect(() => {
    fetchMosques();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-green-700 dark:text-green-300">
          {t("mosqueList")}
        </h1>
        <button
          onClick={() => navigate("/admin/add")}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          ➕ {t("addMosque")}
        </button>
      </div>

      {message && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded mb-4">
          {message}
        </div>
      )}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {mosques.map((mosque) => (
          <div
            key={mosque.mosque_id}
            className="p-4 bg-white dark:bg-gray-800 rounded shadow"
          >
            <h2 className="font-bold text-green-600 dark:text-green-300">
              🕌 {mosque.name_mosque}
            </h2>
            <p>{mosque.address}</p>
            <div className="mt-2 space-x-2">
              <button
                onClick={() => navigate(`/admin/edit/${mosque.mosque_id}`)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                {t("editMosque")}
              </button>
              <button
                onClick={() => handleDelete(mosque.mosque_id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
                {t("deleteMosque")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMosqueList;
