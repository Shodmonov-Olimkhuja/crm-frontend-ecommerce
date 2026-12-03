import "./StudentProfile.css"

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    GraduationCap,
    Users,
    BookOpen,
    CheckCircle2,
    XCircle,
    TrendingUp,
    Clock3,
} from "lucide-react";

import { fetchStudentById } from "../../../entities/student/model/studentSlice";
import LoaderSpinner from "../../../shared/ui/LoaderSpinner/LoaderSpinner";

import "./StudentProfile.css";

export default function StudentProfile() {
    const dispatch = useDispatch();

    const {
        selectedStudent,
        loading,
        error,
    } = useSelector((state) => state.students);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        if (user?.studentId) {
            dispatch(fetchStudentById(user.studentId));
        }
    }, [dispatch, user?.studentId]);

    if (loading) {
        return <LoaderSpinner />;
    }

    if (error) {
        return (
            <div className="student-profile-error">
                <h2>Ошибка</h2>
                <p>{error}</p>
            </div>
        );
    }

    if (!selectedStudent) {
        return (
            <div className="student-profile-error">
                <h2>Студент не найден</h2>
            </div>
        );
    }

    const student = selectedStudent;

    const fullName = [
        student.firstName,
        student.lastName,
        student.middleName,
    ]
        .filter(Boolean)
        .join(" ");

    const statistics = student.statistics || {};

    const grades = student.grades || [];

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("ru-RU", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <div className="student-profile">

            {/* ================= HEADER ================= */}

            <section className="profile-header">

                <div className="profile-main">

                    <div className="avatar-wrapper">
                        <img
                            src={student.avatar}
                            alt={fullName}
                            className="profile-avatar"
                        />

                        <span
                            className={`status-dot ${
                                student.status === "active"
                                    ? "active"
                                    : "inactive"
                            }`}
                        />
                    </div>

                    <div className="profile-info">

                        <div className="profile-name-row">
                            <h1>{fullName}</h1>

                            <span
                                className={`status-badge ${
                                    student.status === "active"
                                        ? "active"
                                        : "inactive"
                                }`}
                            >
                                {student.status === "active"
                                    ? "Активный"
                                    : "Неактивный"}
                            </span>
                        </div>

                        <p className="profile-role">
                            Студент IT-Run Academy
                        </p>

                        <div className="profile-meta">

                            <span>
                                <Mail size={16} />
                                {student.email}
                            </span>

                            <span>
                                <Phone size={16} />
                                {student.phone}
                            </span>

                            <span>
                                <MapPin size={16} />
                                {student.address}
                            </span>

                        </div>

                    </div>

                </div>

                <div className="profile-id">
                    <span>ID студента</span>
                    <strong>#{student.id}</strong>
                </div>

            </section>


            {/* ================= STATISTICS ================= */}

            <section className="stats-grid">

                <div className="stat-card">

                    <div className="stat-icon">
                        <TrendingUp size={22} />
                    </div>

                    <div>
                        <span>Средняя оценка</span>
                        <strong>
                            {statistics.averageGrade ?? "—"}
                        </strong>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        <CheckCircle2 size={22} />
                    </div>

                    <div>
                        <span>Посещаемость</span>
                        <strong>
                            {statistics.attendance ?? 0}%
                        </strong>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        <BookOpen size={22} />
                    </div>

                    <div>
                        <span>Пройдено уроков</span>
                        <strong>
                            {statistics.completedLessons ?? 0}
                        </strong>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        <XCircle size={22} />
                    </div>

                    <div>
                        <span>Пропущено уроков</span>
                        <strong>
                            {statistics.missedLessons ?? 0}
                        </strong>
                    </div>

                </div>

            </section>


            {/* ================= CONTENT ================= */}

            <section className="profile-content">

                {/* LEFT */}

                <div className="profile-left">

                    {/* PERSONAL INFORMATION */}

                    <div className="profile-card">

                        <div className="card-header">
                            <div>
                                <h2>Личная информация</h2>
                                <p>Основная информация о студенте</p>
                            </div>

                            <User size={20} />
                        </div>


                        <div className="info-grid">

                            <div className="info-item">
                                <span>Имя</span>
                                <strong>
                                    {student.firstName}
                                </strong>
                            </div>

                            <div className="info-item">
                                <span>Фамилия</span>
                                <strong>
                                    {student.lastName}
                                </strong>
                            </div>

                            <div className="info-item">
                                <span>Отчество</span>
                                <strong>
                                    {student.middleName || "—"}
                                </strong>
                            </div>

                            <div className="info-item">
                                <span>Дата рождения</span>
                                <strong>
                                    {formatDate(student.birthDate)}
                                </strong>
                            </div>

                            <div className="info-item">
                                <span>Пол</span>
                                <strong>
                                    {student.gender === "male"
                                        ? "Мужской"
                                        : "Женский"}
                                </strong>
                            </div>

                            <div className="info-item">
                                <span>Образование</span>
                                <strong>
                                    {student.education || "—"}
                                </strong>
                            </div>

                            <div className="info-item">
                                <span>Адрес</span>
                                <strong>
                                    {student.address || "—"}
                                </strong>
                            </div>

                            <div className="info-item">
                                <span>Дата поступления</span>
                                <strong>
                                    {formatDate(student.enrollmentDate)}
                                </strong>
                            </div>

                        </div>

                    </div>


                    {/* GRADES */}

                    <div className="profile-card">

                        <div className="card-header">

                            <div>
                                <h2>Последние оценки</h2>
                                <p>Результаты последних занятий</p>
                            </div>

                            <GraduationCap size={20} />

                        </div>


                        <div className="grades-table">

                            <div className="grades-head">
                                <span>Предмет</span>
                                <span>Оценка</span>
                                <span>Дата</span>
                                <span>Статус</span>
                            </div>


                            {grades.length > 0 ? (
                                grades.map((grade) => (

                                    <div
                                        className="grade-row"
                                        key={grade.id}
                                    >

                                        <div className="subject">
                                            <div className="subject-icon">
                                                <BookOpen size={16} />
                                            </div>

                                            <strong>
                                                {grade.subject}
                                            </strong>
                                        </div>


                                        <div>

                                            <span
                                                className={`grade grade-${grade.score}`}
                                            >
                                                {grade.score}
                                            </span>

                                        </div>


                                        <span className="grade-date">
                                            {formatDate(grade.date)}
                                        </span>


                                        <span
                                            className={`attendance ${
                                                grade.status ===
                                                "Присутствовал"
                                                    ? "present"
                                                    : "absent"
                                            }`}
                                        >
                                            {grade.status ===
                                            "Присутствовал" ? (
                                                <>
                                                    <CheckCircle2
                                                        size={15}
                                                    />
                                                    Присутствовал
                                                </>
                                            ) : (
                                                <>
                                                    <XCircle size={15} />
                                                    Отсутствовал
                                                </>
                                            )}
                                        </span>

                                    </div>

                                ))
                            ) : (
                                <div className="empty-grades">
                                    Оценок пока нет
                                </div>
                            )}

                        </div>

                    </div>

                </div>


                {/* RIGHT */}

                <div className="profile-right">

                    {/* COURSE */}

                    <div className="profile-card course-card">

                        <div className="card-header">

                            <div>
                                <h2>Обучение</h2>
                                <p>Текущий курс студента</p>
                            </div>

                            <BookOpen size={20} />

                        </div>


                        <div className="course-content">

                            <div className="course-icon">
                                <GraduationCap size={28} />
                            </div>

                            <div>
                                <span className="course-label">
                                    Курс
                                </span>

                                <h3>
                                    {student.courseId === 2
                                        ? "React Development"
                                        : "Frontend Development"}
                                </h3>
                            </div>

                        </div>


                        <div className="course-details">

                            <div>
                                <span>Группа</span>
                                <strong>
                                    {student.groupId === 2
                                        ? "React-01"
                                        : "Frontend-01"}
                                </strong>
                            </div>

                            <div>
                                <span>Статус</span>
                                <strong className="course-active">
                                    Активный
                                </strong>
                            </div>

                        </div>

                    </div>


                    {/* PARENT */}

                    <div className="profile-card">

                        <div className="card-header">

                            <div>
                                <h2>Родитель</h2>
                                <p>Контактная информация</p>
                            </div>

                            <Users size={20} />

                        </div>


                        {student.parent ? (

                            <div className="parent">

                                <div className="parent-avatar">
                                    {student.parent.name
                                        ?.charAt(0)
                                        ?.toUpperCase()}
                                </div>

                                <div className="parent-info">

                                    <strong>
                                        {student.parent.name}
                                    </strong>

                                    <span>
                                        {student.parent.relationship}
                                    </span>

                                    <a
                                        href={`tel:${student.parent.phone}`}
                                    >
                                        <Phone size={15} />
                                        {student.parent.phone}
                                    </a>

                                </div>

                            </div>

                        ) : (
                            <div className="empty-parent">
                                Данные о родителе отсутствуют
                            </div>
                        )}

                    </div>


                    {/* ATTENDANCE */}

                    <div className="profile-card attendance-card">

                        <div className="card-header">

                            <div>
                                <h2>Посещаемость</h2>
                                <p>Общий показатель</p>
                            </div>

                            <Clock3 size={20} />

                        </div>


                        <div className="attendance-progress">

                            <div className="attendance-circle">

                                <strong>
                                    {statistics.attendance ?? 0}%
                                </strong>

                                <span>посещаемость</span>

                            </div>

                        </div>


                        <div className="attendance-stats">

                            <div>
                                <span>Присутствовал</span>
                                <strong>
                                    {statistics.completedLessons ?? 0}
                                </strong>
                            </div>

                            <div>
                                <span>Пропущено</span>
                                <strong>
                                    {statistics.missedLessons ?? 0}
                                </strong>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}
