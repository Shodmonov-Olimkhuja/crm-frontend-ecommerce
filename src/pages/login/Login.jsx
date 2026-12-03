import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaArrowRight,
} from "react-icons/fa";
import { useDispatch } from "react-redux";
import { login } from "../../features/auth/api/authApi";
import { setUser } from "../../features/auth/model/authSlise";

export default function Login() {

    const navigate = useNavigate();
    const dispatch = useDispatch()

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const [form, setForm] = useState({
        email: "",
        password: "",
        remember: false,
    });


    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!email || !password) {
            setError("Заполните все обязательные поля");
            return;
        }

        try {
            setEmail("")

            const user = await login(email, password)

            dispatch(setUser(user))

            if(user.role === "admin") navigate("/")
            if(user.role === "mentor") navigate("/mentor")
            if(user.role === "student") navigate("/student-profile")
            
        } catch (error) {
            setError(error.message)
        }
    };


    return (

        <div className="min-h-screen bg-gray-50">

            <div className="grid min-h-screen lg:grid-cols-2">


                {/* =========================================
                    LEFT SIDE
                ========================================= */}

                <div
                    className="
                        hidden
                        bg-[#007ac0]
                        lg:flex
                        lg:flex-col
                        lg:justify-between
                        p-12
                        text-white
                    "
                >
                    {/* CENTER */}

                    <div className="max-w-lg">

                        <p
                            className="
                                mb-4
                                text-sm
                                font-medium
                                uppercase
                                tracking-widest
                                text-gray-200
                            "
                        >
                            IT RUN
                        </p>


                        <h2
                            className="
                                text-4xl
                                font-bold
                                leading-tight
                                xl:text-5xl
                            "
                        >
                            Управляйте школой
                            программирования
                            в одном месте.
                        </h2>


                        <p
                            className="
                                mt-6
                                max-w-md
                                text-base
                                leading-7
                                text-gray-200
                            "
                        >
                            Студенты, менторы, группы,
                            расписание, посещаемость и
                            платежи — всё под контролем.
                        </p>


                        {/* FEATURES */}

                        <div className="mt-8 space-y-4">

                            <Feature
                                number="01"
                                title="Студенты"
                                text="Управление студентами и их обучением"
                            />

                            <Feature
                                number="02"
                                title="Обучение"
                                text="Группы, курсы, расписание и занятия"
                            />

                            <Feature
                                number="03"
                                title="Финансы"
                                text="Платежи, доходы и задолженности"
                            />

                        </div>

                    </div>


                    {/* FOOTER */}

                    <p className="text-sm text-gray-200">
                        © 2026 IT School CRM
                    </p>

                </div>


                {/* =========================================
                    RIGHT SIDE
                ========================================= */}

                <div className="flex items-center justify-center px-6 py-12">

                    <div className="w-full max-w-[440px]">


                        {/* MOBILE LOGO */}

                        <div className="mb-10 flex items-center gap-3 lg:hidden">

                            <div
                                className="
                                    flex
                                    h-11
                                    w-11
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-gray-900
                                    text-sm
                                    font-bold
                                    text-white
                                "
                            >
                                IT
                            </div>

                            <div>

                                <h1 className="font-bold text-gray-900">
                                    IT School
                                </h1>

                                <p className="text-xs text-gray-400">
                                    CRM System
                                </p>

                            </div>

                        </div>


                        {/* HEADER */}

                        <div className="mb-8">

                            <h1 className="text-3xl font-bold text-gray-900">
                                Добро пожаловать
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Войдите в систему управления школой
                            </p>

                        </div>


                        {/* FORM */}

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >


                            {/* EMAIL */}

                            <div>

                                <label
                                    htmlFor="email"
                                    className="
                                        mb-2
                                        block
                                        text-sm
                                        font-medium
                                        text-gray-700
                                    "
                                >
                                    Email
                                </label>


                                <div className="relative">

                                    <FaEnvelope
                                        className="
                                            absolute
                                            left-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-gray-400
                                        "
                                        size={15}
                                    />


                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="example@mail.com"
                                        autoComplete="email"
                                        className="
                                            h-12
                                            w-full
                                            rounded-xl
                                            border
                                            border-gray-200
                                            bg-white
                                            pl-11
                                            pr-4
                                            text-sm
                                            text-gray-900
                                            outline-none
                                            transition
                                            placeholder:text-gray-400
                                            focus:border-gray-900
                                            focus:ring-2
                                            focus:ring-gray-900/10
                                        "
                                    />

                                </div>

                            </div>


                            {/* PASSWORD */}

                            <div>

                                <div className="mb-2 flex items-center justify-between">

                                    <label
                                        htmlFor="password"
                                        className="
                                            block
                                            text-sm
                                            font-medium
                                            text-gray-700
                                        "
                                    >
                                        Пароль
                                    </label>


                                    <Link
                                        to="/forgot-password"
                                        className="
                                            text-xs
                                            font-medium
                                            text-gray-500
                                            hover:text-gray-900
                                        "
                                    >
                                        Забыли пароль?
                                    </Link>

                                </div>


                                <div className="relative">

                                    <FaLock
                                        className="
                                            absolute
                                            left-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-gray-400
                                        "
                                        size={15}
                                    />


                                    <input
                                        id="password"
                                        name="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Введите пароль"
                                        autoComplete="current-password"
                                        className="
                                            h-12
                                            w-full
                                            rounded-xl
                                            border
                                            border-gray-200
                                            bg-white
                                            pl-11
                                            pr-12
                                            text-sm
                                            text-gray-900
                                            outline-none
                                            transition
                                            placeholder:text-gray-400
                                            focus:border-gray-900
                                            focus:ring-2
                                            focus:ring-gray-900/10
                                        "
                                    />


                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
                                        }
                                        className="
                                            absolute
                                            right-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-gray-400
                                            transition
                                            hover:text-gray-900
                                        "
                                    >

                                        {showPassword ? (
                                            <FaEyeSlash size={16} />
                                        ) : (
                                            <FaEye size={16} />
                                        )}

                                    </button>

                                </div>

                            </div>


                            {/* ERROR */}

                            {error && (

                                <div
                                    className="
                                        rounded-xl
                                        border
                                        border-red-100
                                        bg-red-50
                                        px-4
                                        py-3
                                        text-sm
                                        text-red-600
                                    "
                                >
                                    {error}
                                </div>

                            )}


                            {/* SUBMIT */}

                            <button
                                type="submit"
                                className="
                                    flex
                                    h-12
                                    w-full
                                    items-center
                                    justify-center
                                    gap-3
                                    rounded-xl
                                    bg-[#007ac0]
                                    text-sm
                                    font-semibold
                                    text-white
                                    transition
                                    hover:bg-gray-800
                                    active:scale-[0.99]
                                "
                            >

                                Войти

                                <FaArrowRight size={13} />

                            </button>

                        </form>


                        {/* DEMO ACCOUNTS */}

                       


                        {/* REGISTER */}

                        <p className="mt-8 text-center text-sm text-gray-500">

                            Нет аккаунта?

                            <Link
                                to="/register"
                                className="
                                    ml-1
                                    font-semibold
                                    text-gray-900
                                    hover:underline
                                "
                            >
                                Зарегистрироваться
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

            <div
                className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-gray-200
                    text-xs
                    font-semibold
                    text-gray-300
                "
            >
                {number}
            </div>

            <div>

                <h3 className="text-sm font-semibold text-white">
                    {title}
                </h3>

                <p className="mt-1 text-sm text-gray-200">
                    {text}
                </p>

            </div>

        </div>

    );
}