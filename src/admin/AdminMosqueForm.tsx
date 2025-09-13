import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  getMosqueById,
  createMosque,
  updateMosque,
  addMosqueImage,
} from "../servieces/mosque.services";

const CLOUD_NAME = "dyjhysqzn"; // اسم حسابك في Cloudinary
const UPLOAD_PRESET = "test123"; // كود ال Upload preset

const AdminMosqueForm = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name_mosque: "",
    address: "",
    latitude: "",
    longitude: "",
    phone_number: "",
    is_historical: false,
  });

  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file || !id || isNaN(Number(id))) {
      alert("❌ معرّف غير صالح");
      return;
    }

    setUploading(true);
    try {
      // يمكنك استخدام دالة uploadToCloudinary إذا كانت مفصولة
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "test123");

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/dyjhysqzn/auto/upload`,
        { method: "POST", body: formData }
      );

      const data = await res.json();
      const imageUrl = data.secure_url;

      await addMosqueImage(Number(id), imageUrl);
      alert("تم رفع الصورة بنجاح");
    } catch (err) {
      console.error(err);
      alert("فشل في رفع الصورة");
    } finally {
      setUploading(false);
      setFile(null);
    }
  };
  

  const fetchMosque = async () => {
    try {
      const m = await getMosqueById(id as string);
      setForm({
        name_mosque: m.name_mosque,
        address: m.address,
        latitude: m.latitude,
        longitude: m.longitude,
        phone_number: m.phone_number,
        is_historical: m.is_historical,
      });
    } catch (error) {
      console.error("❌ Error fetching mosque:", error);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (id) {
        await updateMosque(id, form); // تعديل مسجد موجود
      } else {
        await createMosque(form); // إنشاء مسجد جديد
      }
      navigate("/admin");
    } catch (error) {
      console.error("Submit error:", error);
      alert("حدث خطأ أثناء حفظ البيانات");
    }
  };
  
  useEffect(() => {
    if (id && id !== "undefined") fetchMosque();
  }, [id]);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-green-600">
        {id ? t("editMosque") : t("addMosque")}
      </h2>

      {/* Upload */}
      <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded mb-6">
        <h3 className="text-lg font-semibold mb-2">
          {t("uploadImage") || "Upload Image"}
        </h3>
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="border rounded px-3 py-2 bg-white dark:bg-gray-600 dark:text-white"
          />
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className={`px-4 py-2 rounded text-white mt-2 sm:mt-0 ${
              uploading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {uploading
              ? t("uploading") || "Uploading..."
              : t("upload") || "Upload"}
          </button>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="col-span-full">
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
          <label className="block mb-1 font-medium">{t("latitude")}</label>
          <input
            type="text"
            value={form.latitude}
            onChange={(e) => setForm({ ...form, latitude: e.target.value })}
            className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">{t("longitude")}</label>
          <input
            type="text"
            value={form.longitude}
            onChange={(e) => setForm({ ...form, longitude: e.target.value })}
            className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
            required
          />
        </div>

        <div className="flex items-center gap-2 col-span-full">
          <input
            type="checkbox"
            checked={form.is_historical}
            onChange={(e) =>
              setForm({ ...form, is_historical: e.target.checked })
            }
          />
          <span>{t("isHistorical")}</span>
        </div>

        <div className="col-span-full">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 w-full md:w-auto"
          >
            {id ? t("update") : t("add")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminMosqueForm;
