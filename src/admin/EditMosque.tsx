// src/admin/EditMosque.tsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const CLOUD_NAME = "your_cloud_name";
const UPLOAD_PRESET = "your_unsigned_preset";

const EditMosque = () => {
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
  const [images, setImages] = useState<
    { image_id: number; image_url: string }[]
  >([]);

  const fetchMosque = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/mosque/getById/${id}`
      );
      const m = res.data.mosque;
      setForm({
        name_mosque: m.name_mosque,
        address: m.address,
        latitude: m.latitude,
        longitude: m.longitude,
        phone_number: m.phone_number,
        is_historical: m.is_historical,
      });
      setImages(m.mosque_images || []);
    } catch (error) {
      console.error("❌ Error fetching mosque:", error);
    }
  };

  const handleUpload = async () => {
    if (!file || !id || isNaN(Number(id))) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    setUploading(true);
    try {
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
        formData
      );

      const imageUrl = res.data.secure_url;

      const saveRes = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/mosque_images`,
        {
          image_url: imageUrl,
          mosque_id: Number(id),
        }
      );

      setImages((prev) => [...prev, saveRes.data.image]);
      alert("✅ تم رفع الصورة");
    } catch (err) {
      console.error(err);
      alert("❌ فشل رفع الصورة");
    } finally {
      setUploading(false);
      setFile(null);
    }
  };

  const handleDeleteImage = async (image_id: number) => {
    if (!window.confirm("هل أنت متأكد من حذف الصورة؟")) return;
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/mosque_images/${image_id}`
      );
      setImages((prev) => prev.filter((img) => img.image_id !== image_id));
    } catch (err) {
      console.error("❌ Error deleting image:", err);
      alert("حدث خطأ أثناء الحذف");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/admin/mosques/${id}`,
        form
      );
      alert("✅ تم التحديث");
      navigate("/admin");
    } catch (err) {
      console.error("❌ Error updating mosque:", err);
    }
  };

  useEffect(() => {
    if (id) fetchMosque();
  }, [id]);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-green-600 text-center">
        {t("editMosque")}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.entries(form).map(([key, value]) => (
          <div key={key}>
            <label className="block mb-1 font-medium">{t(key)}</label>
            {typeof value === "boolean" ? (
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
              />
            ) : (
              <input
                type="text"
                value={value}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
              />
            )}
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {t("update")}
        </button>
      </form>

      <div className="mt-10">
        <h3 className="text-lg font-semibold mb-2">{t("uploadImage")}</h3>
        <div className="flex gap-4 items-center">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <button
            onClick={handleUpload}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {uploading ? t("uploading") : t("upload")}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          {images.map((img) => (
            <div key={img.image_id} className="relative">
              <img src={img.image_url} className="rounded w-full" />
              <button
                onClick={() => handleDeleteImage(img.image_id)}
                className="absolute top-1 right-1 bg-red-600 text-white rounded px-2"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EditMosque;
