import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import PrayerTimesCard from "../components/PrayerTimesCard";
import { useAuthStore } from "../store/useAuthStore";
import { getMosqueDetails } from "../servieces/mosque.services";

import {
  getMosqueRatings,
  addMosqueRating,
  deleteMosqueRating,
} from "../servieces/rating.services";

interface MosqueDetailsType {
  mosque_id: number;
  name_mosque: string;
  address: string;
  phone_number: string;
  latitude: number;
  longitude: number;
  average_rating: number | string;
  mosque_images: { image_id: number; image_url: string }[];
  services: { service_id: number; service_name: string; description: string }[];
  activities: { activity_id: number; name: string; details: string }[];
}

interface Rating {
  rating_id: number;
  rating_value: number;
  comment: string;
  user_id: number;
  users: { name_user: string };
}

const decodeToken = (token: string | null): { id: number } | null => {
  if (!token) return null;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const decodedData = JSON.parse(atob(base64));
    return { id: decodedData.id };
  } catch {
    return null;
  }
};

const renderStars = (value: number) =>
  "⭐".repeat(value) + "☆".repeat(5 - value);

const MosqueDetails = () => {
  const { id } = useParams();
  const [mosque, setMosque] = useState<MosqueDetailsType | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [error, setError] = useState("");
  const [newRating, setNewRating] = useState(0);
  const [comment, setComment] = useState("");
  const token = useAuthStore((state) => state.token);
  const user = decodeToken(token);
  const [hasUserRated, setHasUserRated] = useState(false);

  useEffect(() => {
    const fetchMosque = async () => {
      try {
        const mosque = await getMosqueDetails(id as string);
        setMosque(mosque);
      } catch {
        setError("فشل في تحميل تفاصيل المسجد");
      }
    };
    

    const fetchRatings = async () => {
      try {
        const ratings = await getMosqueRatings(id as string);
        setRatings(ratings);

        if (user) {
          const alreadyRated = ratings.some(
            (r: Rating) => r.user_id === user.id
          );
          setHasUserRated(alreadyRated);
        }
      } catch {
        console.error("خطأ في تحميل التقييمات");
      }
    };
    
    fetchMosque();
    fetchRatings();
  }, [id, user]);

  const handleAddRating = async () => {
    if (!newRating || !comment) return;
    try {
      await addMosqueRating({
        mosque_id: id as string,
        user_id: user!.id,
        rating_value: newRating,
        comment,
      });

      setNewRating(0);
      setComment("");
      const ratings = await getMosqueRatings(id as string);
      setRatings(ratings);
      setHasUserRated(true);
    } catch (err: any) {
      alert(err.response?.data?.msg || "فشل في إضافة التقييم");
    }
  };
  

  const handleDeleteRating = async (ratingId: number) => {
    try {
      await deleteMosqueRating(ratingId);
      setRatings((prev) => prev.filter((r) => r.rating_id !== ratingId));
      setHasUserRated(false);
    } catch {
      alert("فشل في حذف التقييم");
    }
  };
  
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;
  if (!mosque)
    return <p className="text-center mt-10">جارٍ تحميل التفاصيل...</p>;

  return (
    <>
      <div className="max-w-4xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold mb-4 text-green-700 dark:text-green-300">
          {mosque.name_mosque}
        </h2>
        <p className="mb-2">📍 العنوان: {mosque.address}</p>
        <p className="mb-2">📞 الهاتف: {mosque.phone_number}</p>
        <p className="mb-4">⭐ التقييم: {mosque.average_rating}</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {mosque.mosque_images.map((img) => (
            <img
              key={img.image_id}
              src={img.image_url}
              alt="Mosque"
              className="w-full h-40 object-cover rounded"
            />
          ))}
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">الخدمات</h3>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
            {mosque.services.map((s) => (
              <li key={s.service_id}>
                {s.service_name}: {s.description}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">الأنشطة</h3>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
            {mosque.activities.map((a) => (
              <li key={a.activity_id}>
                {a.name}: {a.details}
              </li>
            ))}
          </ul>
        </div>

        {/* ✅ التقييمات */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">التقييمات</h3>
          {ratings.map((r) => (
            <div
              key={r.rating_id}
              className="bg-gray-100 dark:bg-gray-700 p-3 mb-2 rounded-lg flex justify-between"
            >
              <div>
                <p className="text-sm font-semibold">{r.users.name_user}</p>
                <p className="text-yellow-500">{renderStars(r.rating_value)}</p>
                <p>{r.comment}</p>
              </div>
              {user?.id === r.user_id && (
                <button
                  onClick={() => handleDeleteRating(r.rating_id)}
                  className="text-red-500 hover:text-red-700"
                >
                  حذف
                </button>
              )}
            </div>
          ))}
        </div>

        {/* ✅ إضافة تقييم */}
        {user && !hasUserRated && (
          <div className="mt-6">
            <h4 className="text-lg font-semibold mb-2">أضف تقييمك</h4>
            <div className="flex gap-1 mb-2 text-xl cursor-pointer">
              {[1, 2, 3, 4, 5].map((val) => (
                <span
                  key={val}
                  onClick={() => setNewRating(val)}
                  className={
                    val <= newRating ? "text-yellow-500" : "text-gray-400"
                  }
                >
                  ★
                </span>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="اكتب تعليقك..."
              className="w-full p-2 border rounded mb-2 dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={handleAddRating}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              إرسال التقييم
            </button>
          </div>
        )}

        {user && hasUserRated && (
          <p className="text-yellow-600 mt-4">
            ✅ لقد قمت بتقييم هذا المسجد مسبقًا.
          </p>
        )}
      </div>

      {/* ✅ مواقيت الصلاة */}
      <div className="max-w-4xl mx-auto mt-6">
        <PrayerTimesCard lat={mosque.latitude} lng={mosque.longitude} />
      </div>
    </>
  );
};

export default MosqueDetails;
