import { useState } from "react";
import { Mail, MoreVertical, Phone, Eye, Edit3, Trash2 } from "lucide-react";


export default function CardMentor({ teacherStatus, teacher, onEdit, onDelete, onView }) {
    const [openMenu, setOpenMenu] = useState(false);

    return (
        <div className="mentor-card">

            {/* CARD TOP */}
            <div className="mentor-card-top">

                <div className="mentor-person">

                    {/* AVATAR */}
                    <div className="mentor-avatar">
                        {teacher.avatar ? (
                            <img
                                src={teacher.avatar}
                                alt={`${teacher.name} ${teacher.surname}`}
                            />
                        ) : (
                            <span>
                                {teacher.name
                                    ?.charAt(0)
                                    ?.toUpperCase()}

                                {teacher.surname
                                    ?.charAt(0)
                                    ?.toUpperCase()}
                            </span>
                        )}
                    </div>

                    {/* NAME */}
                    <div className="mentor-name">
                        <h3>
                            {teacher.name} {teacher.surname}
                        </h3>

                        <p>
                            {teacher.specialization ||
                                "Преподаватель"}
                        </p>
                    </div>
                </div>

                {/* MENU */}
                <div className="relative">

                    <button
                        type="button"
                        onClick={() => setOpenMenu((prev) => !prev)}
                        className="
                            flex h-9 w-9 items-center justify-center
                            rounded-lg
                            bg-transparent
                            text-slate-500
                            transition
                            hover:bg-slate-100
                            hover:text-slate-900
                        "
                    >
                        <MoreVertical size={20} />
                    </button>

                    {openMenu && (
                        <div
                            className="
                                absolute right-0 top-11 z-50
                                w-48
                                rounded-xl
                                border border-slate-200
                                bg-white
                                p-1.5
                                shadow-lg
                                shadow-slate-200/60
                            "
                        >

                            {/* VIEW */}
                            <button
                                type="button"
                                onClick={() => {
                                    setOpenMenu(false);
                                    onView?.(teacher);
                                }}
                                className="
                                    flex w-full items-center gap-3
                                    rounded-lg
                                    px-3 py-2.5
                                    text-left text-sm
                                    text-slate-700
                                    transition
                                    hover:bg-slate-100
                                "
                            >
                                <Eye size={16} />
                                <span>Профиль</span>
                            </button>

                            {/* EDIT */}
                            <button
                                type="button"
                                onClick={() => {
                                    setOpenMenu(false);
                                    onEdit?.(teacher);
                                }}
                                className="
                                    flex w-full items-center gap-3
                                    rounded-lg
                                    px-3 py-2.5
                                    text-left text-sm
                                    text-slate-700
                                    transition
                                    hover:bg-slate-100
                                "
                            >
                                <Edit3 size={16} />
                                <span>Редактировать</span>
                            </button>

                            {/* DELETE */}
                            <button
                                type="button"
                                onClick={() => {
                                    setOpenMenu(false);
                                    onDelete?.(teacher);
                                }}
                                className="
                                    flex w-full items-center gap-3
                                    rounded-lg
                                    px-3 py-2.5
                                    text-left text-sm
                                    text-red-500
                                    transition
                                    hover:bg-red-50
                                "
                            >
                                <Trash2 size={16} />
                                <span>Удалить</span>
                            </button>

                        </div>
                    )}
                </div>
            </div>

            {/* STATUS */}
            <div className="mentor-status-row">
                <span
                    className={`mentor-status ${
                        teacherStatus === "active"
                            ? "active"
                            : "inactive"
                    }`}
                >
                    <span className="status-point" />

                    {teacherStatus === "active"
                        ? "Активен"
                        : "Неактивен"}
                </span>
            </div>

            {/* CONTACTS */}
            <div className="mentor-contacts">

                <div>
                    <Mail size={16} />

                    <span>
                        {teacher.email || "—"}
                    </span>
                </div>

                <div>
                    <Phone size={16} />

                    <span>
                        {teacher.phone || "—"}
                    </span>
                </div>

            </div>

            {/* STATS */}
            <div className="mentor-card-stats">

                <div>
                    <strong>2</strong>
                    <span>Группы</span>
                </div>

                <div>
                    <strong>35</strong>
                    <span>Студенты</span>
                </div>

                <div>
                    <strong>48</strong>
                    <span>Занятия</span>
                </div>

            </div>

            {/* PROFILE */}
            <button
                type="button"
                onClick={() => onView?.(teacher)}
                className="
                    mentor-details-btn
                    transition
                    hover:bg-slate-100
                "
            >
                Подробнее
            </button>

        </div>
    );
}