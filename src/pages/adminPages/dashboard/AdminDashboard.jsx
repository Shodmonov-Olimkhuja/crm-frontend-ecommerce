import { FaUserGraduate, FaChalkboardTeacher, FaLayerGroup, FaMoneyBillWave, FaArrowUp, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaEllipsisH, } from "react-icons/fa";
import Chart from "react-apexcharts";
import { useEffect } from "react";
import axios from "axios";


export default function AdminDashboard() {
    async function getData() {
        try {
            const response = await axios.get("http://localhost:5102/weatherforecast")
            console.log(response);
        } catch (error) {

        }
    }

    useEffect(() => {
        getData()
    }, [])




    const stats = [
        {
            title: "Всего студентов",
            value: "328",
            change: "+12.5%",
            description: "за этот месяц",
            icon: <FaUserGraduate />,
        },
        {
            title: "Менторы",
            value: "18",
            change: "+2",
            description: "новых в этом месяце",
            icon: <FaChalkboardTeacher />,
        },
        {
            title: "Активные группы",
            value: "24",
            change: "+3",
            description: "по сравнению с прошлым месяцем",
            icon: <FaLayerGroup />,
        },
        {
            title: "Доход за месяц",
            value: "$8,450",
            change: "+18.2%",
            description: "по сравнению с прошлым месяцем",
            icon: <FaMoneyBillWave />,
        },
    ];


    // =========================================
    // REVENUE CHART
    // =========================================

    const revenueOptions = {
        chart: {
            type: "area",
            toolbar: {
                show: false,
            },
            zoom: {
                enabled: false,
            },
        },

        colors: ["#111827"],

        stroke: {
            curve: "smooth",
            width: 3,
        },

        fill: {
            type: "gradient",
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.25,
                opacityTo: 0.02,
                stops: [0, 100],
            },
        },

        dataLabels: {
            enabled: false,
        },

        grid: {
            borderColor: "#f3f4f6",
            strokeDashArray: 4,
        },

        xaxis: {
            categories: [
                "Фев",
                "Мар",
                "Апр",
                "Май",
                "Июн",
                "Июл",
                "Авг",
            ],

            axisBorder: {
                show: false,
            },

            axisTicks: {
                show: false,
            },

            labels: {
                style: {
                    colors: "#9ca3af",
                    fontSize: "12px",
                },
            },
        },

        yaxis: {
            labels: {
                style: {
                    colors: "#9ca3af",
                    fontSize: "12px",
                },

                formatter: (value) => {
                    return `$${(value / 1000).toFixed(0)}k`;
                },
            },
        },

        tooltip: {
            theme: "light",

            y: {
                formatter: (value) => {
                    return `$${value.toLocaleString()}`;
                },
            },
        },

        markers: {
            size: 0,

            hover: {
                size: 6,
            },
        },
    };


    const revenueSeries = [
        {
            name: "Доход",
            data: [
                4200,
                5100,
                4700,
                6200,
                7100,
                6900,
                8450,
            ],
        },
    ];


    // =========================================
    // ATTENDANCE CHART
    // =========================================

    const attendanceOptions = {

        chart: {
            type: "donut",
        },

        labels: [
            "Присутствуют",
            "Отсутствуют",
            "Опоздали",
        ],

        colors: [
            "#111827",
            "#d1d5db",
            "#9ca3af",
        ],

        stroke: {
            width: 0,
        },

        dataLabels: {
            enabled: false,
        },

        legend: {
            show: false,
        },

        plotOptions: {

            pie: {

                donut: {

                    size: "72%",

                    labels: {

                        show: true,

                        name: {
                            show: true,
                            color: "#9ca3af",
                            fontSize: "12px",
                        },

                        value: {
                            show: true,
                            color: "#111827",
                            fontSize: "24px",
                            fontWeight: 700,

                            formatter: () => {
                                return "86%";
                            },
                        },

                        total: {
                            show: true,
                            showAlways: true,
                            label: "Посещаемость",

                            formatter: () => {
                                return "86%";
                            },
                        },
                    },
                },
            },
        },

        tooltip: {
            y: {
                formatter: (value) => {
                    return `${value}%`;
                },
            },
        },
    };


    const attendanceSeries = [
        86,
        9,
        5,
    ];


    // =========================================
    // LESSONS
    // =========================================

    const lessons = [
        {
            time: "18:00",
            title: "Frontend Development",
            group: "FE-01",
            mentor: "Olim Shodmonov",
            room: "Кабинет 204",
            students: 14,
        },

        {
            time: "19:30",
            title: "JavaScript",
            group: "JS-02",
            mentor: "Aziz Karimov",
            room: "Кабинет 201",
            students: 12,
        },

        {
            time: "20:00",
            title: "React Development",
            group: "REACT-01",
            mentor: "Muhammad Ali",
            room: "Кабинет 203",
            students: 16,
        },
    ];


    // =========================================
    // PAYMENTS
    // =========================================

    const payments = [
        {
            name: "Olimjon Karimov",
            group: "FE-01",
            amount: "$200",
            date: "Сегодня, 14:32",
            status: "Оплачено",
        },

        {
            name: "Muhammad Rahimov",
            group: "JS-02",
            amount: "$150",
            date: "Сегодня, 12:15",
            status: "Оплачено",
        },

        {
            name: "Azizbek Saidov",
            group: "REACT-01",
            amount: "$200",
            date: "13 августа",
            status: "Оплачено",
        },

        {
            name: "Rustam Ismoilov",
            group: "FE-02",
            amount: "$100",
            date: "13 августа",
            status: "Частично",
        },
    ];


    // =========================================
    // DEBTS
    // =========================================

    const debts = [
        {
            name: "Saidov Farrukh",
            group: "FE-03",
            debt: "$200",
            days: "8 дней",
        },

        {
            name: "Karimov Aziz",
            group: "JS-01",
            debt: "$150",
            days: "5 дней",
        },

        {
            name: "Rahimov Muhammad",
            group: "REACT-02",
            debt: "$100",
            days: "3 дня",
        },
    ];


    return (

        <div className="space-y-5">


            {/* =========================================
                HEADER
            ========================================= */}

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                <div>

                    <h1 className="text-md font-bold text-gray-900">
                        Добрый день, Администратор 👋
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Вот что происходит в вашей школе сегодня.
                    </p>

                </div>


                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        className="
                            flex
                            h-10
                            items-center
                            gap-2
                            rounded-xl
                            border
                            border-gray-200
                            bg-white
                            px-4
                            text-sm
                            font-medium
                            text-gray-700
                            transition
                            hover:bg-gray-50
                        "
                    >

                        <FaCalendarAlt size={14} />

                        Сегодня

                    </button>


                    <button
                        type="button"
                        className="
                            h-10
                            rounded-xl
                            bg-[#007ac0]
                            px-5
                            text-sm
                            font-medium
                            text-white
                            transition
                            hover:bg-gray-800
                        "
                    >
                        + Добавить студента
                    </button>

                </div>

            </div>


            {/* =========================================
                KPI
            ========================================= */}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {stats.map((stat) => (

                    <div
                        key={stat.title}
                        className="
                            rounded-2xl
                            border
                            border-gray-200
                            bg-white
                            p-5
                            shadow-sm
                            transition
                            hover:shadow-md
                        "
                    >

                        <div className="flex items-start justify-between">

                            <div>

                                <p className="text-sm text-gray-500">
                                    {stat.title}
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                    {stat.value}
                                </h2>

                            </div>


                            <div
                                className="
                                    flex
                                    h-11
                                    w-11
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-gray-100
                                    text-gray-700
                                "
                            >
                                {stat.icon}
                            </div>

                        </div>


                        <div className="mt-4 flex items-center gap-2">

                            <span
                                className="
                                    flex
                                    items-center
                                    gap-1
                                    text-xs
                                    font-semibold
                                    text-green-600
                                "
                            >

                                <FaArrowUp size={10} />

                                {stat.change}

                            </span>


                            <span className="text-xs text-gray-400">
                                {stat.description}
                            </span>

                        </div>

                    </div>

                ))}

            </div>


            {/* =========================================
                REVENUE + ATTENDANCE
            ========================================= */}

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">


                {/* =====================================
                    REVENUE
                ===================================== */}

                <div
                    className="
                        rounded-2xl
                        border
                        border-gray-200
                        bg-white
                        p-6
                        shadow-sm
                        xl:col-span-2
                    "
                >

                    <div className="flex items-center justify-between">

                        <div>

                            <h3 className="font-semibold text-gray-900">
                                Доход
                            </h3>

                            <p className="mt-1 text-sm text-gray-400">
                                Доход школы за последние 7 месяцев
                            </p>

                        </div>


                        <button
                            type="button"
                            className="
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-lg
                                text-gray-400
                                transition
                                hover:bg-gray-100
                            "
                        >
                            <FaEllipsisH />
                        </button>

                    </div>


                    {/* APEXCHART */}

                    <div className="mt-6">

                        <Chart
                            options={revenueOptions}
                            series={revenueSeries}
                            type="area"
                            height={320}
                        />

                    </div>

                </div>


                {/* =====================================
                    ATTENDANCE
                ===================================== */}

                <div
                    className="
                        rounded-2xl
                        border
                        border-gray-200
                        bg-white
                        p-6
                        shadow-sm
                    "
                >

                    <div className="flex items-center justify-between">

                        <div>

                            <h3 className="font-semibold text-gray-900">
                                Посещаемость
                            </h3>

                            <p className="mt-1 text-sm text-gray-400">
                                За текущий месяц
                            </p>

                        </div>


                        <button
                            type="button"
                            className="
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                rounded-lg
                                text-gray-400
                                hover:bg-gray-100
                            "
                        >
                            <FaEllipsisH />
                        </button>

                    </div>


                    <div className="mt-5">

                        <Chart
                            options={attendanceOptions}
                            series={attendanceSeries}
                            type="donut"
                            height={250}
                        />

                    </div>


                    {/* LEGEND */}

                    <div className="mt-2 space-y-4">

                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-3">

                                <span className="h-2.5 w-2.5 rounded-full bg-gray-900" />

                                <span className="text-sm text-gray-600">
                                    Присутствуют
                                </span>

                            </div>

                            <span className="text-sm font-semibold text-gray-900">
                                86%
                            </span>

                        </div>


                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-3">

                                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />

                                <span className="text-sm text-gray-600">
                                    Отсутствуют
                                </span>

                            </div>

                            <span className="text-sm font-semibold text-gray-900">
                                9%
                            </span>

                        </div>


                        <div className="flex items-center justify-between">

                            <div className="flex items-center gap-3">

                                <span className="h-2.5 w-2.5 rounded-full bg-gray-400" />

                                <span className="text-sm text-gray-600">
                                    Опоздали
                                </span>

                            </div>

                            <span className="text-sm font-semibold text-gray-900">
                                5%
                            </span>

                        </div>

                    </div>

                </div>

            </div>


            {/* =========================================
                TODAY LESSONS
            ========================================= */}

            <div
                className="
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    p-6
                    shadow-sm
                "
            >

                <div className="flex items-center justify-between">

                    <div>

                        <h3 className="font-semibold text-gray-900">
                            Сегодняшние занятия
                        </h3>

                        <p className="mt-1 text-sm text-gray-400">
                            Расписание занятий на сегодня
                        </p>

                    </div>


                    <button
                        type="button"
                        className="
                            text-sm
                            font-medium
                            text-gray-600
                            hover:text-gray-900
                        "
                    >
                        Смотреть все →
                    </button>

                </div>


                <div className="mt-6 overflow-x-auto">

                    <table className="w-full min-w-[700px]">

                        <thead>

                            <tr className="border-b border-gray-100">

                                <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Время
                                </th>

                                <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Курс
                                </th>

                                <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Ментор
                                </th>

                                <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Аудитория
                                </th>

                                <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    Студенты
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {lessons.map((lesson) => (

                                <tr
                                    key={`${lesson.time}-${lesson.group}`}
                                    className="border-b border-gray-50 last:border-0"
                                >

                                    <td className="py-4">

                                        <div className="flex items-center gap-2">

                                            <FaClock
                                                size={13}
                                                className="text-gray-400"
                                            />

                                            <span className="text-sm font-semibold text-gray-900">
                                                {lesson.time}
                                            </span>

                                        </div>

                                    </td>


                                    <td className="py-4">

                                        <p className="text-sm font-medium text-gray-900">
                                            {lesson.title}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            Группа {lesson.group}
                                        </p>

                                    </td>


                                    <td className="py-4 text-sm text-gray-600">
                                        {lesson.mentor}
                                    </td>


                                    <td className="py-4">

                                        <div className="flex items-center gap-2 text-sm text-gray-600">

                                            <FaMapMarkerAlt
                                                size={12}
                                                className="text-gray-400"
                                            />

                                            {lesson.room}

                                        </div>

                                    </td>


                                    <td className="py-4">

                                        <span
                                            className="
                                                rounded-lg
                                                bg-gray-100
                                                px-3
                                                py-1.5
                                                text-xs
                                                font-medium
                                                text-gray-700
                                            "
                                        >
                                            {lesson.students} студентов
                                        </span>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>


            {/* =========================================
                PAYMENTS + DEBTS
            ========================================= */}

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">


                {/* PAYMENTS */}

                <div
                    className="
                        rounded-2xl
                        border
                        border-gray-200
                        bg-white
                        p-6
                        shadow-sm
                    "
                >

                    <div className="flex items-center justify-between">

                        <div>

                            <h3 className="font-semibold text-gray-900">
                                Последние платежи
                            </h3>

                            <p className="mt-1 text-sm text-gray-400">
                                Последние финансовые операции
                            </p>

                        </div>


                        <button
                            type="button"
                            className="
                                text-sm
                                font-medium
                                text-gray-600
                                hover:text-gray-900
                            "
                        >
                            Все платежи →
                        </button>

                    </div>


                    <div className="mt-5 divide-y divide-gray-100">

                        {payments.map((payment) => (

                            <div
                                key={`${payment.name}-${payment.date}`}
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    py-4
                                "
                            >

                                <div className="flex items-center gap-3">

                                    <div
                                        className="
                                            flex
                                            h-10
                                            w-10
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-gray-100
                                            text-xs
                                            font-semibold
                                            text-gray-700
                                        "
                                    >
                                        {payment.name
                                            .split(" ")
                                            .map((word) => word[0])
                                            .join("")
                                            .slice(0, 2)
                                        }
                                    </div>


                                    <div>

                                        <p className="text-sm font-medium text-gray-900">
                                            {payment.name}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            {payment.group} · {payment.date}
                                        </p>

                                    </div>

                                </div>


                                <div className="text-right">

                                    <p className="text-sm font-semibold text-gray-900">
                                        {payment.amount}
                                    </p>

                                    <p
                                        className={`
                                            mt-1
                                            text-xs
                                            ${payment.status === "Оплачено"
                                                ? "text-green-600"
                                                : "text-orange-500"
                                            }
                                        `}
                                    >
                                        {payment.status}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>


                {/* DEBTS */}

                <div
                    className="
                        rounded-2xl
                        border
                        border-gray-200
                        bg-white
                        p-6
                        shadow-sm
                    "
                >

                    <div className="flex items-center justify-between">

                        <div>

                            <h3 className="font-semibold text-gray-900">
                                Задолженности
                            </h3>

                            <p className="mt-1 text-sm text-gray-400">
                                Студенты с неоплаченным обучением
                            </p>

                        </div>


                        <button
                            type="button"
                            className="
                                text-sm
                                font-medium
                                text-gray-600
                                hover:text-gray-900
                            "
                        >
                            Все →
                        </button>

                    </div>


                    <div className="mt-5 divide-y divide-gray-100">

                        {debts.map((student) => (

                            <div
                                key={student.name}
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    py-4
                                "
                            >

                                <div className="flex items-center gap-3">

                                    <div
                                        className="
                                            flex
                                            h-10
                                            w-10
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-gray-100
                                            text-xs
                                            font-semibold
                                            text-gray-700
                                        "
                                    >
                                        {student.name
                                            .split(" ")
                                            .map((word) => word[0])
                                            .join("")
                                            .slice(0, 2)
                                        }
                                    </div>


                                    <div>

                                        <p className="text-sm font-medium text-gray-900">
                                            {student.name}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            {student.group}
                                        </p>

                                    </div>

                                </div>


                                <div className="text-right">

                                    <p className="text-sm font-semibold text-red-600">
                                        {student.debt}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        просрочка {student.days}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}