import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const HOME_BY_ROLE = {
    admin: "/",
    student: "/student-profile",
};

export default function ErrorPage({ code, text }) {
    const { user } = useSelector((state) => state.auth);
    const home = user ? (HOME_BY_ROLE[user.role] ?? "/login") : "/login";

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50 px-6 text-center">
            <p className="text-6xl font-bold text-[#007ac0]">{code}</p>
            <h1 className="text-xl font-semibold text-gray-900">{text}</h1>
            <Link
                to={home}
                className="mt-2 rounded-xl bg-[#007ac0] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
                На главную
            </Link>
        </div>
    );
}
