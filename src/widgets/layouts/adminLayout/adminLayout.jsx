import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../../features/auth/model/authSlice";
import { FaHome, FaChalkboardTeacher, FaUserGraduate, FaBook, FaLayerGroup, FaCalendarAlt, FaClipboardCheck, FaTasks, FaCreditCard, FaChartBar, FaBell, FaCog, FaBars, FaSignOutAlt, FaMoon, FaStore  } from "react-icons/fa";
import ButtonIcon from "../../../shared/ui/Button/ButtonIcon";

export default function AdminLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login", { replace: true });
    };

    const [isOpen, setIsOpen] = useState(true);

    const menuItems = [
        {
            icon: <FaHome />,
            title: "Главная",
            link: "/",
        },
        {
            icon: <FaUserGraduate />,
            title: "Студенты",
            link: "/students",
        },
        {
            icon: <FaChalkboardTeacher />,
            title: "Менторы",
            link: "/mentors",
        },
        {
            icon: <FaBook />,
            title: "Курсы",
            link: "/courses",
        },
        {
            icon: <FaLayerGroup />,
            title: "Группы",
            link: "/groups",
        },
        {
            icon: <FaCalendarAlt />,
            title: "Расписание",
            link: "/schedule",
        },
        {
            icon: <FaClipboardCheck />,
            title: "Посещаемость",
            link: "/attendance",
        },
        {
            icon: <FaTasks />,
            title: "Задания",
            link: "/assignments",
        },
        {
            icon: <FaCreditCard />,
            title: "Платежи",
            link: "/payments",
        },
        {
            icon: <FaChartBar />,
            title: "Отчёты",
            link: "/reports",
        },
        {
            icon: <FaStore />,
            title: "Магазин наград",
            link: "/market",
        },
    ];

    const systemItems = [
        {
            icon: <FaBell />,
            title: "Уведомления",
            link: "/notifications",
        },
        {
            icon: <FaCog />,
            title: "Настройки",
            link: "/settings",
        },
    ];

    // =========================================
    // ACTIVE LINK
    // =========================================

    const isActive = (link) => {
        if (link === "/") {
            return location.pathname === "/";
        }

        return location.pathname.startsWith(link);
    };

    // =========================================
    // TOGGLE SIDEBAR
    // =========================================

    const toggleSidebar = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* =========================================
                SIDEBAR
            ========================================= */}

            <aside
                className={`
                    fixed
                    left-0
                    top-0
                    z-50
                    flex
                    h-screen
                    flex-col
                    overflow-hidden
                    border-r
                    border-gray-200
                    bg-white
                    transition-all
                    duration-300

                    ${isOpen
                        ? "w-[210px]"
                        : "w-[64px]"
                    }
                `}
            >

                {/* =========================================
                    MENU
                ========================================= */}

                <div
                    className={`
                        flex-1
                        overflow-y-auto
                        py-6
                        transition-all
                        duration-300

                        ${isOpen
                            ? "px-4"
                            : "px-2"
                        }
                    `}
                >

                    {/* =========================================
                        УПРАВЛЕНИЕ
                    ========================================= */}

                    {isOpen && (
                        <p
                            className="
                                mb-3
                                px-3
                                text-[12px]
                                font-semibold
                                uppercase
                                tracking-wider
                                text-gray-400
                            "
                        >
                            Управление
                        </p>
                    )}
                    <nav className="space-y-1">

                        {menuItems.map((item) => {

                            const active = isActive(item.link);

                            return (
                                <Link
                                    key={item.link}
                                    to={item.link}
                                    title={!isOpen ? item.title : undefined}
                                    className={`
                                        flex
                                        h-9
                                        items-center
                                        rounded-lg
                                        whitespace-nowrap
                                        text-[13px]
                                        font-medium
                                        transition-all
                                        duration-200

                                        ${
                                            isOpen
                                                ? "gap-3 px-3"
                                                : "justify-center px-0"
                                        }

                                        ${
                                            active
                                                ? "bg-[#007ac0] text-white"
                                                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                        }
                                    `}
                                >

                                    {/* ICON */}

                                    <span
                                        className="
                                            flex
                                            w-4
                                            shrink-0
                                            items-center
                                            justify-center
                                            text-base
                                        "
                                    >
                                        {item.icon}
                                    </span>

                                    {/* TITLE */}

                                    {isOpen && (
                                        <span>
                                            {item.title}
                                        </span>
                                    )}

                                </Link>
                            );
                        })}

                    </nav>


                    {/* =========================================
                        СИСТЕМА
                    ========================================= */}

                    {isOpen && (
                        <p
                            className="
                                mb-3
                                mt-6
                                px-3
                                text-[12px]
                                font-semibold
                                uppercase
                                tracking-wider
                                text-gray-400
                            "
                        >
                            Система
                        </p>
                    )}

                    <nav className="space-y-1">

                        {systemItems.map((item) => {

                            const active = isActive(item.link);

                            return (
                                <Link
                                    key={item.link}
                                    to={item.link}
                                    title={!isOpen ? item.title : undefined}
                                    className={`
                                        flex
                                        h-9
                                        items-center
                                        rounded-xl
                                        whitespace-nowrap
                                        text-[13px]
                                        font-medium
                                        transition-all
                                        duration-200

                                        ${
                                            isOpen
                                                ? "gap-3 px-3"
                                                : "justify-center px-0"
                                        }

                                        ${
                                            active
                                                ? "bg-gray-900 text-white"
                                                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                        }
                                    `}
                                >

                                    {/* ICON */}

                                    <span
                                        className="
                                            flex
                                            w-4
                                            shrink-0
                                            items-center
                                            justify-center
                                            text-base
                                        "
                                    >
                                        {item.icon}
                                    </span>

                                    {/* TITLE */}

                                    {isOpen && (
                                        <span>
                                            {item.title}
                                        </span>
                                    )}

                                </Link>
                            );
                        })}

                    </nav>

                </div>


                {/* =========================================
                    USER
                ========================================= */}

                <div
                    className="
                        shrink-0
                        border-t
                        border-gray-100
                        p-3
                    "
                >

                    <div
                        className={`
                            flex
                            items-center
                            rounded-xl
                            p-2
                            transition-all
                            duration-300

                            ${
                                isOpen
                                    ? "gap-3"
                                    : "justify-center"
                            }
                        `}
                    >

                        {/* =========================================
                            AVATAR
                        ========================================= */}

                        <div
                            className="
                                flex
                                h-9
                                w-9
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                bg-[#007ac0]
                                text-xs
                                font-semibold
                                text-white
                            "
                        >
                            AD
                        </div>


                        {/* =========================================
                            USER INFO
                        ========================================= */}

                        {isOpen && (
                            <div className="min-w-0 flex-1">

                                <p
                                    className="
                                        truncate
                                        text-sm
                                        font-semibold
                                        text-gray-900
                                    "
                                >
                                    Администратор
                                </p>

                                <p
                                    className="
                                        truncate
                                        text-xs
                                        text-gray-400
                                    "
                                >
                                    admin@itschool.tj
                                </p>

                            </div>
                        )}


                        {/* =========================================
                            LOGOUT
                        ========================================= */}

                        {isOpen && (
                            <button
                                type="button"
                                title="Выйти"
                                onClick={handleLogout}
                                className="
                                    flex
                                    h-8
                                    w-8
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-lg
                                    text-gray-400
                                    transition
                                    hover:bg-gray-100
                                    hover:text-gray-900
                                "
                            >
                                <FaSignOutAlt size={14} />
                            </button>
                        )}

                    </div>

                </div>

            </aside>


            {/* =========================================
                MAIN
            ========================================= */}

            <main
                className={`
                    min-h-screen
                    transition-all
                    duration-300

                    ${
                        isOpen
                            ? "ml-[210px]"
                            : "ml-[64px]"
                    }
                `}
            >

                {/* =========================================
                    HEADER
                ========================================= */}

                <header
                    className="
                        sticky
                        top-0
                        z-40
                        flex
                        h-[50px]
                        items-center
                        justify-between
                        border-b
                        border-gray-200
                        bg-white/95
                        px-5
                        backdrop-blur
                    "
                >

                    {/* LEFT */}

                    <div className="flex items-center gap-4">

                        <ButtonIcon
                            onClick={toggleSidebar}
                            obj={{
                                icon: <FaBars size={14} />,
                                notification: false,
                            }}
                        />

                    </div>


                    {/* RIGHT */}

                    <div className="flex items-center gap-4">

                        {/* DARK MODE */}

                        <ButtonIcon
                            obj={{
                                icon: <FaMoon size={14} />,
                                notification: false,
                            }}
                        />


                        {/* NOTIFICATION */}

                        <ButtonIcon
                            obj={{
                                icon: <FaBell size={14} />,
                                notification: true,
                            }}
                        />


                        {/* USER */}

                        <div className="flex items-center gap-3">

                            <div
                                className="
                                    flex
                                    h-9
                                    w-9
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-[#007ac0]
                                    text-sm
                                    font-semibold
                                    text-white
                                "
                            >
                                AD
                            </div>

                            <div className="hidden md:block">

                                <p
                                    className="
                                        text-sm
                                        font-semibold
                                        text-gray-900
                                    "
                                >
                                    Администратор
                                </p>

                                <p
                                    className="
                                        text-xs
                                        text-gray-400
                                    "
                                >
                                    Admin
                                </p>

                            </div>

                        </div>

                    </div>

                </header>


                {/* =========================================
                    PAGE CONTENT
                ========================================= */}

                <div className="p-5">
                    <Outlet />
                </div>

            </main>

        </div>
    );
}