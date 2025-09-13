import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// تحميل جميع ملفات الترجمة بشكل ديناميكي من مجلد locales
const translationFiles = import.meta.glob("./locales/*/translation.json", {
  eager: true,
});

// إنشاء كائن الموارد الديناميكي
const resources: Record<string, { translation: any }> = {};

for (const path in translationFiles) {
  // استخراج رمز اللغة من مسار الملف، مثل 'en' أو 'fr' أو 'tr'
  const lang = path.split("/")[2];
  const translation = (translationFiles[path] as any).default;

  resources[lang] = {
    translation,
  };
}

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // اللغة الافتراضية
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
