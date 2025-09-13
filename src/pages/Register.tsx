import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../servieces/mosque.services";

const Register = () => {
  const [formData, setFormData] = useState({
    name_user: "",
    email: "",
    password: "",
    phone_number: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await registerUser(formData);
      setSuccess("تم التسجيل بنجاح! 👌");
      setError("");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || "حدث خطأ أثناء التسجيل");
      setSuccess("");
    }
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-3xl font-bold text-center text-green-700 dark:text-white mb-6">
          إنشاء حساب جديد
        </h2>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        {success && (
          <p className="text-green-600 text-center mb-4">{success}</p>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <input
            type="text"
            name="name_user"
            placeholder="الاسم الكامل"
            value={formData.name_user}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-xl dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-green-400"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="البريد الإلكتروني"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-xl dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-green-400"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="كلمة المرور"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-xl dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-green-400"
            required
          />

          <input
            type="text"
            name="phone_number"
            placeholder="رقم الهاتف"
            value={formData.phone_number}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-xl dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-green-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-xl transition"
          >
            إنشاء الحساب
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
