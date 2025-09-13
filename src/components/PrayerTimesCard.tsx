import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

interface Props {
  lat: number;
  lng: number;
}

const PrayerTimesCard = ({ lat, lng }: Props) => {
  const { t } = useTranslation();
  const [times, setTimes] = useState<null | Record<string, string>>(null);
  const [error, setError] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/prayer-times`,
          {
            params: { lat, lng },
          }
        );
        setTimes(res.data.times);
        setDate(res.data.date);
      } catch (err) {
        setError(t("errorLoading") || "فشل في تحميل مواقيت الصلاة");
      }
    };

    fetchPrayerTimes();
  }, [lat, lng, t]);

  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;

  if (!times)
    return <p className="text-center mt-4">{t("loadingPrayerTimes")}</p>;

  return (
    <div className="mt-6 p-4 bg-green-100 dark:bg-green-900 rounded-xl shadow-md">
      <h3 className="text-lg font-bold text-green-700 dark:text-green-300 mb-3">
        {t("prayerTimes")} ({date})
      </h3>
      <ul className="space-y-1 text-sm text-gray-800 dark:text-white">
        <li>
          🕓 {t("fajr")}: {times.fajr}
        </li>
        <li>
          🌅 {t("sunrise")}: {times.sunrise}
        </li>
        <li>
          🕌 {t("dhuhr")}: {times.dhuhr}
        </li>
        <li>
          ☀️ {t("asr")}: {times.asr}
        </li>
        <li>
          🌇 {t("maghrib")}: {times.maghrib}
        </li>
        <li>
          🌙 {t("isha")}: {times.isha}
        </li>
      </ul>
    </div>
  );
};

export default PrayerTimesCard;
