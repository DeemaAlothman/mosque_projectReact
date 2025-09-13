import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { fetchUserProfile } from "../servieces/mosque.services";
interface User {
  user_id: number;
  name_user: string;
  email: string;
  phone_number: string;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const { t } = useTranslation();

  
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = await fetchUserProfile(); // ✅ استخدام الخدمة
        setUser(user);
      } catch (err: any) {
        setError(t("profileError") || "حدث خطأ أثناء تحميل الملف الشخصي");
      }
    };

    fetchProfile();
  }, [t]);
  
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

  if (!user) return <p className="text-center mt-10">{t("loading")}</p>;

  return (
    <div className="max-w-xl mx-auto p-6 mt-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-green-700 dark:text-green-300 mb-4">
        {t("profile")}
      </h2>
      <div className="space-y-2 text-gray-700 dark:text-gray-200">
        <p>
          👤 {t("name")}: {user.name_user}
        </p>
        <p>
          📧 {t("email")}: {user.email}
        </p>
        <p>
          📱 {t("phone")}: {user.phone_number}
        </p>
      </div>
    </div>
  );
};

export default Profile;
