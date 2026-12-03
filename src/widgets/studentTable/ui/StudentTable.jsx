import { useMemo, useState } from "react";
import {
    FaEye,
    FaEdit,
    FaTrash,
    FaSearch,
    FaFilter,
    FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function StudentTable({
    students = [],
    groups = [],
    courses = [],
}) {
    // =========================================================
    // STATE
    // =========================================================

    const [search, setSearch] = useState("");

    const [groupFilter, setGroupFilter] = useState("");
    const [courseFilter, setCourseFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [attendanceFilter, setAttendanceFilter] = useState("");

    // Открыты ли фильтры
    const [showFilters, setShowFilters] = useState(false);

    // =========================================================
    // ACTIVE FILTERS COUNT
    // =========================================================

    const activeFiltersCount = [
        groupFilter,
        courseFilter,
        statusFilter,
        attendanceFilter,
    ].filter(Boolean).length;

    const hasFilters =
        search ||
        groupFilter ||
        courseFilter ||
        statusFilter ||
        attendanceFilter;

    // =========================================================
    // FILTER STUDENTS
    // =========================================================

    const filteredStudents = useMemo(() => {
        return students.filter((student) => {
            // -------------------------------------------------
            // SEARCH
            // -------------------------------------------------

            const fullName = `
                ${student.firstName || ""}
                ${student.lastName || ""}
                ${student.middleName || ""}
            `.toLowerCase();

            const phone = String(student.phone || "").toLowerCase();

            const email = String(student.email || "").toLowerCase();

            const searchValue = search.trim().toLowerCase();

            const matchesSearch =
                !searchValue ||
                fullName.includes(searchValue) ||
                phone.includes(searchValue) ||
                email.includes(searchValue);

            // -------------------------------------------------
            // GROUP
            // -------------------------------------------------

            const matchesGroup =
                !groupFilter ||
                String(student.groupId) === String(groupFilter);

            // -------------------------------------------------
            // COURSE
            // -------------------------------------------------

            const matchesCourse =
                !courseFilter ||
                String(student.courseId) === String(courseFilter);

            // -------------------------------------------------
            // STATUS
            // -------------------------------------------------

            const matchesStatus =
                !statusFilter ||
                student.status === statusFilter;

            // -------------------------------------------------
            // ATTENDANCE
            // -------------------------------------------------

            const grades = student.grades || [];

            const presentCount = grades.filter(
                (grade) => grade.status === "Присутствовал"
            ).length;

            const attendance =
                grades?.length > 0
                    ? (presentCount * 100) / grades.length
                    : 0;

            let matchesAttendance = true;

            if (attendanceFilter === "high") {
                matchesAttendance = attendance >= 90;
            }

            if (attendanceFilter === "medium") {
                matchesAttendance =
                    attendance >= 75 && attendance < 90;
            }

            if (attendanceFilter === "low") {
                matchesAttendance = attendance < 75;
            }

            // -------------------------------------------------
            // RESULT
            // -------------------------------------------------

            return (
                matchesSearch &&
                matchesGroup &&
                matchesCourse &&
                matchesStatus &&
                matchesAttendance
            );
        });
    }, [
        students,
        search,
        groupFilter,
        courseFilter,
        statusFilter,
        attendanceFilter,
    ]);

    // =========================================================
    // RESET FILTERS
    // =========================================================

    function resetFilters() {
        setSearch("");
        setGroupFilter("");
        setCourseFilter("");
        setStatusFilter("");
        setAttendanceFilter("");
    }

    return (
        <div className="w-full">

            {/* =================================================
                SEARCH + FILTER BUTTON
            ================================================= */}

            <div className="mb-4 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 p-4">

                    {/* ================= SEARCH ================= */}

                    <div className="relative flex-1">

                        <FaSearch
                            size={14}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            placeholder="Поиск по имени, телефону или email..."
                            className="
                                h-10
                                w-full
                                rounded-lg
                                border
                                border-gray-200
                                bg-white
                                pl-10
                                pr-10
                                text-sm
                                text-gray-700
                                outline-none
                                transition
                                placeholder:text-gray-400
                                focus:border-[#007ac0]
                                focus:ring-2
                                focus:ring-[#007ac0]/10
                            "
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                className="
                                    absolute
                                    right-3
                                    top-1/2
                                    -translate-y-1/2
                                    text-gray-400
                                    transition
                                    hover:text-gray-700
                                "
                            >
                                <FaTimes size={13} />
                            </button>
                        )}

                    </div>

                    {/* ================= FILTER BUTTON ================= */}

                    <button
                        type="button"
                        onClick={() =>
                            setShowFilters((prev) => !prev)
                        }
                        className={`
                            flex
                            h-10
                            shrink-0
                            items-center
                            gap-2
                            rounded-lg
                            border
                            px-4
                            text-sm
                            font-medium
                            transition
                            ${
                                showFilters || activeFiltersCount > 0
                                    ? "border-[#007ac0] bg-[#007ac0]/5 text-[#007ac0]"
                                    : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                            }
                        `}
                    >

                        <FaFilter size={13} />

                        <span>
                            Фильтры
                        </span>

                        {/* Количество фильтров */}

                        {activeFiltersCount > 0 && (
                            <span
                                className="
                                    flex
                                    h-5
                                    min-w-5
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-[#007ac0]
                                    px-1.5
                                    text-[10px]
                                    font-semibold
                                    text-white
                                "
                            >
                                {activeFiltersCount}
                            </span>
                        )}

                        {/* Arrow */}

                        <svg
                            className={`
                                h-4
                                w-4
                                transition-transform
                                duration-200
                                ${
                                    showFilters
                                        ? "rotate-180"
                                        : ""
                                }
                            `}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m6 9 6 6 6-6"
                            />
                        </svg>

                    </button>

                </div>

                {/* =================================================
                    FILTER DROPDOWN
                ================================================= */}

                <div
                    className={`
                        grid
                        transition-all
                        duration-300
                        ease-in-out
                        ${
                            showFilters
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                        }
                    `}
                >

                    <div className="overflow-hidden">

                        <div className="border-t border-gray-100 p-4">

                            {/* ================= FILTERS ================= */}

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                                {/* ================= GROUP ================= */}

                                <div>

                                    <label className="mb-1.5 block text-xs font-medium text-gray-500">
                                        Группа
                                    </label>

                                    <select
                                        value={groupFilter}
                                        onChange={(e) =>
                                            setGroupFilter(
                                                e.target.value
                                            )
                                        }
                                        className="
                                            h-10
                                            w-full
                                            rounded-lg
                                            border
                                            border-gray-200
                                            bg-white
                                            px-3
                                            text-sm
                                            text-gray-600
                                            outline-none
                                            transition
                                            focus:border-[#007ac0]
                                            focus:ring-2
                                            focus:ring-[#007ac0]/10
                                        "
                                    >
                                        <option value="">
                                            Все группы
                                        </option>

                                        {groups.map((group) => (
                                            <option
                                                key={group.id}
                                                value={group.id}
                                            >
                                                {group.name}
                                            </option>
                                        ))}
                                    </select>

                                </div>

                                {/* ================= COURSE ================= */}

                                <div>

                                    <label className="mb-1.5 block text-xs font-medium text-gray-500">
                                        Курс
                                    </label>

                                    <select
                                        value={courseFilter}
                                        onChange={(e) =>
                                            setCourseFilter(
                                                e.target.value
                                            )
                                        }
                                        className="
                                            h-10
                                            w-full
                                            rounded-lg
                                            border
                                            border-gray-200
                                            bg-white
                                            px-3
                                            text-sm
                                            text-gray-600
                                            outline-none
                                            transition
                                            focus:border-[#007ac0]
                                            focus:ring-2
                                            focus:ring-[#007ac0]/10
                                        "
                                    >
                                        <option value="">
                                            Все курсы
                                        </option>

                                        {courses.map((course) => (
                                            <option
                                                key={course.id}
                                                value={course.id}
                                            >
                                                {course.name}
                                            </option>
                                        ))}
                                    </select>

                                </div>

                                {/* ================= STATUS ================= */}

                                <div>

                                    <label className="mb-1.5 block text-xs font-medium text-gray-500">
                                        Статус
                                    </label>

                                    <select
                                        value={statusFilter}
                                        onChange={(e) =>
                                            setStatusFilter(
                                                e.target.value
                                            )
                                        }
                                        className="
                                            h-10
                                            w-full
                                            rounded-lg
                                            border
                                            border-gray-200
                                            bg-white
                                            px-3
                                            text-sm
                                            text-gray-600
                                            outline-none
                                            transition
                                            focus:border-[#007ac0]
                                            focus:ring-2
                                            focus:ring-[#007ac0]/10
                                        "
                                    >
                                        <option value="">
                                            Все статусы
                                        </option>

                                        <option value="active">
                                            Активные
                                        </option>

                                        <option value="inactive">
                                            Неактивные
                                        </option>

                                        <option value="graduated">
                                            Выпускники
                                        </option>
                                    </select>

                                </div>

                                {/* ================= ATTENDANCE ================= */}

                                <div>

                                    <label className="mb-1.5 block text-xs font-medium text-gray-500">
                                        Посещаемость
                                    </label>

                                    <select
                                        value={attendanceFilter}
                                        onChange={(e) =>
                                            setAttendanceFilter(
                                                e.target.value
                                            )
                                        }
                                        className="
                                            h-10
                                            w-full
                                            rounded-lg
                                            border
                                            border-gray-200
                                            bg-white
                                            px-3
                                            text-sm
                                            text-gray-600
                                            outline-none
                                            transition
                                            focus:border-[#007ac0]
                                            focus:ring-2
                                            focus:ring-[#007ac0]/10
                                        "
                                    >
                                        <option value="">
                                            Любая
                                        </option>

                                        <option value="high">
                                            90% и выше
                                        </option>

                                        <option value="medium">
                                            75% – 89%
                                        </option>

                                        <option value="low">
                                            Ниже 75%
                                        </option>
                                    </select>

                                </div>

                            </div>

                            {/* ================= FILTER FOOTER ================= */}

                            <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-3 sm:flex-row sm:items-center sm:justify-between">

                                <p className="text-xs text-gray-500">

                                    Найдено студентов:{" "}

                                    <span className="font-semibold text-gray-700">
                                        {filteredStudents.length}
                                    </span>

                                </p>

                                {hasFilters && (
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="
                                            flex
                                            items-center
                                            gap-1.5
                                            text-xs
                                            font-medium
                                            text-[#007ac0]
                                            transition
                                            hover:text-[#006da8]
                                            hover:underline
                                        "
                                    >
                                        <FaTimes size={10} />

                                        Сбросить фильтры
                                    </button>
                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* =================================================
                TABLE
            ================================================= */}

            <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse text-left">

                        {/* ================= THEAD ================= */}

                        <thead>

                            <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">

                                <th className="px-4 py-3.5">
                                    №
                                </th>

                                <th className="px-4 py-3.5">
                                    Студент
                                </th>

                                <th className="px-4 py-3.5">
                                    Группа
                                </th>

                                <th className="px-4 py-3.5">
                                    Курс
                                </th>

                                <th className="px-4 py-3.5">
                                    Контакт
                                </th>

                                <th className="px-4 py-3.5">
                                    Email
                                </th>

                                <th className="px-4 py-3.5">
                                    Посещаемость
                                </th>

                                <th className="px-4 py-3.5">
                                    Статус
                                </th>

                                <th className="px-4 py-3.5 text-center">
                                    Действия
                                </th>

                            </tr>

                        </thead>

                        {/* ================= TBODY ================= */}

                        <tbody className="divide-y divide-gray-100 text-sm text-gray-700">

                            {filteredStudents.length > 0 ? (

                                filteredStudents.map(
                                    (student, index) => {

                                        // ================= GROUP =================

                                        const studentGroup =
                                            groups.find(
                                                (group) =>
                                                    String(
                                                        group.id
                                                    ) ===
                                                    String(
                                                        student.groupId
                                                    )
                                            );

                                        // ================= COURSE =================

                                        const studentCourse =
                                            courses.find(
                                                (course) =>
                                                    String(
                                                        course.id
                                                    ) ===
                                                    String(
                                                        student.courseId
                                                    )
                                            );

                                        // ================= ATTENDANCE =================

                                        const grades =
                                            student.grades || [];

                                        const present =
                                            grades.filter(
                                                (grade) =>
                                                    grade.status ===
                                                    "Присутствовал"
                                            ).length;

                                        const attendance =
                                            grades.length > 0
                                                ? (present * 100) /
                                                  grades.length
                                                : 0;

                                        // ================= STATUS =================

                                        const isActive =
                                            student.status ===
                                            "active";

                                        return (
                                            <tr
                                                key={student.id}
                                                className="
                                                    transition-colors
                                                    hover:bg-gray-50/80
                                                "
                                            >

                                                {/* № */}

                                                <td className="px-4 py-3.5 font-medium text-gray-400">
                                                    {index + 1}
                                                </td>

                                                {/* STUDENT */}

                                                <td className="px-4 py-3.5 font-medium text-[#007ac0]">

                                                    <Link
                                                        to={`/student-profile/${student.id}`}
                                                        className="hover:underline"
                                                    >
                                                        {student.lastName}{" "}
                                                        {student.firstName}{" "}
                                                        {student.middleName}
                                                    </Link>

                                                </td>

                                                {/* GROUP */}

                                                <td className="px-4 py-3.5 text-[#007ac0]">
                                                    {studentGroup
                                                        ? studentGroup.name
                                                        : "Без группы"}
                                                </td>

                                                {/* COURSE */}

                                                <td className="px-4 py-3.5 text-[#007ac0]">
                                                    {studentCourse
                                                        ? studentCourse.name
                                                        : "Без курса"}
                                                </td>

                                                {/* PHONE */}

                                                <td className="px-4 py-3.5 font-medium text-gray-500">
                                                    {student.phone ||
                                                        "—"}
                                                </td>

                                                {/* EMAIL */}

                                                <td className="px-4 py-3.5 font-medium text-gray-500">
                                                    {student.email ||
                                                        "—"}
                                                </td>

                                                {/* ATTENDANCE */}

                                                <td className="px-4 py-3.5 text-gray-500">

                                                    <p className="my-1 text-center">
                                                        {attendance.toFixed(
                                                            1
                                                        )}
                                                        %
                                                    </p>

                                                    <div className="h-1 w-full rounded-full bg-gray-200">

                                                        <div
                                                            style={{
                                                                width: `${attendance}%`,
                                                            }}
                                                            className={`
                                                                h-full
                                                                rounded-full
                                                                ${
                                                                    attendance <
                                                                    50
                                                                        ? "bg-red-500"
                                                                        : attendance <
                                                                            75
                                                                          ? "bg-yellow-400"
                                                                          : "bg-green-500"
                                                                }
                                                            `}
                                                        />

                                                    </div>

                                                </td>

                                                {/* STATUS */}

                                                <td className="px-4 py-3.5">

                                                    <span
                                                        className={`
                                                            inline-flex
                                                            items-center
                                                            rounded-full
                                                            px-2.5
                                                            py-0.5
                                                            text-xs
                                                            font-medium
                                                            ${
                                                                isActive
                                                                    ? "bg-green-100 text-green-800"
                                                                    : student.status ===
                                                                        "graduated"
                                                                      ? "bg-blue-100 text-blue-800"
                                                                      : "bg-red-100 text-red-800"
                                                            }
                                                        `}
                                                    >
                                                        {student.status ===
                                                        "active"
                                                            ? "Активный"
                                                            : student.status ===
                                                                "inactive"
                                                              ? "Неактивный"
                                                              : "Выпустился"}
                                                    </span>

                                                </td>

                                                {/* ACTIONS */}

                                                <td className="px-4 py-3.5">

                                                    <div className="flex items-center justify-center gap-2">

                                                        {/* VIEW */}

                                                        <Link
                                                            to={`/student-profile/${student.id}`}
                                                            title="Просмотреть"
                                                            className="
                                                                rounded-lg
                                                                p-1.5
                                                                text-gray-500
                                                                transition-colors
                                                                hover:bg-purple-50
                                                                hover:text-purple-600
                                                            "
                                                        >
                                                            <FaEye
                                                                size={15}
                                                            />
                                                        </Link>

                                                        {/* EDIT */}

                                                        <button
                                                            type="button"
                                                            title="Редактировать"
                                                            className="
                                                                rounded-lg
                                                                p-1.5
                                                                text-gray-500
                                                                transition-colors
                                                                hover:bg-blue-50
                                                                hover:text-blue-600
                                                            "
                                                        >
                                                            <FaEdit
                                                                size={15}
                                                            />
                                                        </button>

                                                        {/* DELETE */}

                                                        <button
                                                            type="button"
                                                            title="Удалить"
                                                            className="
                                                                rounded-lg
                                                                p-1.5
                                                                text-gray-500
                                                                transition-colors
                                                                hover:bg-red-50
                                                                hover:text-red-600
                                                            "
                                                        >
                                                            <FaTrash
                                                                size={15}
                                                            />
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>
                                        );
                                    }
                                )

                            ) : (

                                /* ================= EMPTY ================= */

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="py-14 text-center"
                                    >

                                        <div className="flex flex-col items-center justify-center">

                                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">

                                                <FaSearch
                                                    size={18}
                                                    className="text-gray-400"
                                                />

                                            </div>

                                            <p className="text-sm font-medium text-gray-600">
                                                Студенты не найдены
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400">
                                                Попробуйте изменить параметры поиска или фильтрации
                                            </p>

                                            {hasFilters && (
                                                <button
                                                    type="button"
                                                    onClick={
                                                        resetFilters
                                                    }
                                                    className="
                                                        mt-3
                                                        text-xs
                                                        font-medium
                                                        text-[#007ac0]
                                                        hover:underline
                                                    "
                                                >
                                                    Сбросить фильтры
                                                </button>
                                            )}

                                        </div>

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}