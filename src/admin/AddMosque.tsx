import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMapbox } from "../hooks/useMapbox";
import { addNewMosque } from "../servieces/mosque.services";

const AddMosque = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name_mosque: "",
    address: "",
    phone_number: "",
    is_historical: false,
  });

  const { mapContainer, coordinates } = useMapbox();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const sanitizedForm = {
      ...form,
      latitude: parseFloat(coordinates.latitude),
      longitude: parseFloat(coordinates.longitude),
      is_historical: Boolean(form.is_historical),
    };

    if (isNaN(sanitizedForm.latitude) || isNaN(sanitizedForm.longitude)) {
      alert("يرجى تحديد موقع صالح من الخريطة.");
      return;
    }

    try {
      const res = await addNewMosque(sanitizedForm); // ✅ استخدام الخدمة
      const newId = res?.mosque?.mosque_id;

      if (!newId || typeof newId !== "number") {
        alert("⚠️ لم يتم الحصول على ID صالح للمسجد.");
        return;
      }

      alert("تمت إضافة المسجد بنجاح ✅");
      navigate(`/admin/edit/${newId}`);
    } catch (err) {
      console.error("❌ Submit error:", err);
      alert("حدث خطأ أثناء الإضافة");
    }
  };
  

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-green-700 text-center">
        {t("addMosque") || "إضافة مسجد"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">{t("mosqueName")}</label>
          <input
            type="text"
            value={form.name_mosque}
            onChange={(e) => setForm({ ...form, name_mosque: e.target.value })}
            className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">{t("address")}</label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">{t("phoneNumber")}</label>
          <input
            type="text"
            value={form.phone_number}
            onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
            className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">{t("locationOnMap")}</label>
          <div ref={mapContainer} className="w-full h-64 border rounded" />
          <p className="text-sm text-gray-600 mt-1">
            {t("clickToSelectLocation") || "انقر على الخريطة لتحديد الموقع"}
          </p>
          <p className="text-xs mt-1">
            {t("latitude")}: {coordinates.latitude} | {t("longitude")}:{" "}
            {coordinates.longitude}
          </p>
        </div>

        <label className="flex items-center space-x-2 mt-2">
          <input
            type="checkbox"
            checked={form.is_historical}
            onChange={(e) =>
              setForm({ ...form, is_historical: e.target.checked })
            }
          />
          <span>{t("isHistorical")}</span>
        </label>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {t("add") || "إضافة"}
        </button>
      </form>
    </div>
  );
};

export default AddMosque;
