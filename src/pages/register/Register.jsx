
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from "react-icons/fa";

import { register } from "../../features/auth/api/authApi";
import { setUser } from "../../features/auth/model/authSlice";

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Заполните все обязательные поля");
      return;
    }

    if (password !== confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    try {
      setLoading(true);

      const user = await register({
        name,
        email,
        password,
      });

      dispatch(setUser(user));

      navigate("/student-profile", { replace: true });
    } catch (error) {
      setError(
        error.isAxiosError
          ? "Сервер недоступен, попробуйте позже"
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="hidden bg-[#007ac0] p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="max-w-lg">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-gray-200">
              IT RUN
            </p>

            <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
              Начните управлять своим обучением.
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-gray-200">
              Создайте аккаунт в IT School CRM и получите доступ
              к своей учебной информации.
            </p>

            <div className="mt-8 space-y-4">
              <Feature
                number="01"
                title="Личный кабинет"
                text="Вся информация об обучении в одном месте"
              />

              <Feature
                number="02"
                title="Курсы"
                text="Доступ к вашим учебным курсам"
              />

              <Feature
                number="03"
                title="Удобство"
                text="Следите за своим обучением"
              />
            </div>
          </div>

          <p className="text-sm text-gray-200">
            © 2026 IT School CRM
          </p>
        </div>

        {/* RIGHT SIDE */}

        <div className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-[440px]">

            {/* HEADER */}

            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">
                Создать аккаунт
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Заполните данные для регистрации
              </p>
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Имя
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Введите ваше имя"
                    autoComplete="name"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />
                </div>
              </div>

              {/* EMAIL */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@mail.com"
                    autoComplete="email"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />
                </div>
              </div>

              {/* PASSWORD */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Пароль
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Минимум 6 символов"
                    autoComplete="new-password"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-12 text-sm text-gray-900 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Повторите пароль
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Повторите пароль"
                    autoComplete="new-password"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-12 text-sm text-gray-900 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* ERROR */}

              {error && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#007ac0] text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Регистрация..." : "Зарегистрироваться"}
                <FaArrowRight size={13} />
              </button>

            </form>

            {/* LOGIN LINK */}

            <p className="mt-7 text-center text-sm text-gray-500">
              Уже есть аккаунт?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#007ac0] hover:underline"
              >
                Войти
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ number, title, text }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-xs font-semibold text-gray-300">
        {number}
      </div>

      <div>
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm text-gray-200">{text}</p>
      </div>
    </div>
  );
}
